//! Update check against the public GitHub Releases API.
//!
//! The latest published release is compared with the version compiled into
//! this build (semantic `major.minor.patch`, numeric comparison per part).
//! `UpdateCheck` caches the answer so GitHub is asked at most once every
//! `REFRESH_AFTER`, while the menu and the capture notification stay instant.

use std::time::{Duration, Instant};

use serde::Serialize;

const RELEASES_URL: &str = "https://api.github.com/repos/mreclick/ScreenGlass/releases/latest";
const FALLBACK_URL: &str = "https://github.com/mreclick/ScreenGlass/releases/latest";

/// How long a finished check stays fresh before the app asks GitHub again.
const REFRESH_AFTER: Duration = Duration::from_secs(30 * 60);

/// Test-build override: set at compile time with `SCREENGLASS_FAKE_VERSION=0.1.999`
/// so a build can exercise the update notification without a real release.
fn compiled_version() -> String {
    option_env!("SCREENGLASS_FAKE_VERSION")
        .unwrap_or(env!("CARGO_PKG_VERSION"))
        .to_string()
}

#[derive(Debug, Clone, Serialize)]
pub struct UpdateInfo {
    /// True when a newer release exists than the running build.
    pub has_update: bool,
    /// Version of this build, e.g. `0.1.12`.
    pub current: String,
    /// Latest published release version without the `v`, e.g. `0.1.13`.
    pub latest: String,
    /// GitHub release page to open, never empty once a check succeeded.
    pub url: String,
}

impl UpdateInfo {
    pub fn empty() -> Self {
        Self {
            has_update: false,
            current: compiled_version(),
            latest: String::new(),
            url: String::new(),
        }
    }
}

/// Cached state of the update check, stored in `AppState`.
#[derive(Debug, Default)]
pub struct UpdateCheck {
    info: Option<UpdateInfo>,
    checked_at: Option<Instant>,
    checking: bool,
}

impl UpdateCheck {
    /// The cached result, if a check has succeeded.
    pub fn current(&self) -> Option<UpdateInfo> {
        self.info.clone()
    }

    /// True when the last successful check found a newer release.
    pub fn has_update(&self) -> bool {
        self.info.as_ref().map(|i| i.has_update).unwrap_or(false)
    }

    /// Returns true when a new network check should start: none is running and
    /// the previous attempt is older than `REFRESH_AFTER` (or never ran).
    pub fn should_refresh(&mut self) -> bool {
        if self.checking {
            return false;
        }
        if self
            .checked_at
            .map(|at| at.elapsed() < REFRESH_AFTER)
            .unwrap_or(false)
        {
            return false;
        }
        self.checking = true;
        true
    }

    pub fn store(&mut self, info: UpdateInfo) {
        self.info = Some(info);
        self.checked_at = Some(Instant::now());
        self.checking = false;
    }

    /// Record a failed attempt: keep the previous known info, and wait out
    /// `REFRESH_AFTER` before retrying instead of hammering GitHub.
    pub fn failed(&mut self) {
        self.checked_at = Some(Instant::now());
        self.checking = false;
    }
}

/// Parse a numeric version from a tag or package version (`v0.1.11` -> `[0,1,11]`).
pub fn version_parts(raw: &str) -> Vec<u64> {
    let core = raw
        .trim()
        .trim_start_matches(['v', 'V'])
        .split(['-', '+', ' '])
        .next()
        .unwrap_or("");
    let parts: Vec<u64> = core
        .split('.')
        .map(|part| part.parse::<u64>().unwrap_or(0))
        .collect();
    if parts.is_empty() || parts.iter().all(|p| *p == 0) {
        Vec::new()
    } else {
        parts
    }
}

/// True when `latest` is strictly newer than `current`.
pub fn is_newer(latest: &str, current: &str) -> bool {
    let a = version_parts(latest);
    let b = version_parts(current);
    if a.is_empty() || b.is_empty() {
        return false;
    }
    let len = a.len().max(b.len());
    for i in 0..len {
        let x = *a.get(i).unwrap_or(&0);
        let y = *b.get(i).unwrap_or(&0);
        if x != y {
            return x > y;
        }
    }
    false
}

/// Query GitHub for the latest release and compare it with this build.
pub async fn fetch_latest() -> Result<UpdateInfo, String> {
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(10))
        .user_agent(format!("ScreenGlass/{}", compiled_version()))
        .build()
        .map_err(|e| e.to_string())?;

    let response = client
        .get(RELEASES_URL)
        .header("Accept", "application/vnd.github+json")
        .send()
        .await
        .map_err(|e| e.to_string())?;

    if !response.status().is_success() {
        return Err(format!("GitHub responded with {}", response.status()));
    }

    let body: serde_json::Value = response.json().await.map_err(|e| e.to_string())?;
    let tag = body
        .get("tag_name")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();
    if version_parts(&tag).is_empty() {
        return Err("no version tag in release response".into());
    }
    let url = body
        .get("html_url")
        .and_then(|v| v.as_str())
        .filter(|u| !u.is_empty())
        .unwrap_or(FALLBACK_URL)
        .to_string();

    let current = compiled_version();
    Ok(UpdateInfo {
        has_update: is_newer(&tag, &current),
        current,
        latest: tag.trim_start_matches(['v', 'V']).to_string(),
        url,
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn version_parts_strip_tag_prefix_and_suffix() {
        assert_eq!(version_parts("v0.1.11"), vec![0, 1, 11]);
        assert_eq!(version_parts("0.2.0-beta.1"), vec![0, 2, 0]);
        assert_eq!(version_parts(" 1.10.0 "), vec![1, 10, 0]);
        assert!(version_parts("").is_empty());
        assert!(version_parts("nightly").is_empty());
    }

    #[test]
    fn is_newer_compares_numerically_not_lexically() {
        assert!(is_newer("0.1.10", "0.1.9"));
        assert!(!is_newer("0.1.9", "0.1.10"));
        assert!(is_newer("v0.2.0", "0.1.11"));
        assert!(!is_newer("0.1.11", "0.1.11"));
        assert!(!is_newer("0.1.10", "0.1.11"));
        assert!(is_newer("1.0", "0.9.9"));
        assert!(is_newer("0.1.12", "0.1.11"));
    }

    #[test]
    fn empty_or_garbage_tags_never_report_an_update() {
        assert!(!is_newer("", "0.1.11"));
        assert!(!is_newer("nightly", "0.1.11"));
        assert!(!is_newer("0.0.0", "0.0.0"));
    }

    #[test]
    fn check_refreshes_only_when_idle_and_stale() {
        let mut check = UpdateCheck::default();
        assert!(check.should_refresh());
        // A second call while the request is in flight is ignored.
        assert!(!check.should_refresh());
        check.store(UpdateInfo {
            has_update: true,
            current: "0.1.11".into(),
            latest: "0.1.12".into(),
            url: FALLBACK_URL.into(),
        });
        assert!(!check.should_refresh());
        assert!(check.has_update());
        assert_eq!(check.current().unwrap().latest, "0.1.12");
    }

    #[test]
    fn failed_check_is_not_marked_as_update_and_allows_retry() {
        let mut check = UpdateCheck::default();
        assert!(check.should_refresh());
        check.failed();
        assert!(!check.has_update());
        assert!(check.current().is_none());
        // Not retried in the same moment, and the lock is released.
        assert!(!check.should_refresh());
    }
}
