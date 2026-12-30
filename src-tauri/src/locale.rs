//! Detects the system UI language and maps it onto the 13 interface languages
//! ScreenGlass translates. Used when the saved language is `auto`.

/// Interface language codes ScreenGlass ships translations for.
const SUPPORTED: [&str; 13] = [
    "en", "ru", "uk", "de", "fr", "es", "it", "pt", "pl", "tr", "zh-cn", "ja", "ko",
];

/// Maps a locale tag (`ru_RU.UTF-8`, `zh-Hans-CN`, `sr_RS@latin`, `de-DE`) to an
/// interface language code, or `None` when that language is not translated.
pub fn map_locale(tag: &str) -> Option<&'static str> {
    // Keep only the language subtag: drop region, encoding and modifier.
    let trimmed = tag
        .trim()
        .trim_matches(|c| c == '"' || c == '\'' || c == '(' || c == ')');
    let first = trimmed.split(':').next().unwrap_or("");
    let no_encoding = first.split(['.', '@']).next().unwrap_or("");
    let language = no_encoding
        .split(['_', '-'])
        .next()
        .unwrap_or("")
        .to_lowercase();
    match language.as_str() {
        // The menu has one Chinese entry: Simplified (zh-CN).
        "zh" => Some("zh-cn"),
        other => SUPPORTED.iter().copied().find(|code| *code == other),
    }
}

/// Picks the first supported language from a `LANGUAGE`-style list (`ru:en_US`).
#[cfg_attr(not(test), allow(dead_code))]
pub fn pick_from_list(value: &str) -> Option<&'static str> {
    value.split(':').find_map(map_locale)
}

/// Candidate locale tags in priority order for this operating system.
pub fn candidates() -> Vec<String> {
    let mut out = Vec::new();
    #[cfg(target_os = "windows")]
    out.extend(windows_locale());
    #[cfg(target_os = "linux")]
    out.extend(linux_locales());
    #[cfg(target_os = "macos")]
    out.extend(macos_locales());
    // Environment variables work on every platform and are what Linux desktops
    // and macOS terminals set.
    out.extend(env_locales());
    out
}

/// System language as one of the interface codes, when translated.
pub fn detect_system_language() -> Option<&'static str> {
    candidates().into_iter().find_map(|tag| map_locale(&tag))
}

fn env_locales() -> Vec<String> {
    let mut out = Vec::new();
    for key in ["LANGUAGE", "LC_ALL", "LC_MESSAGES", "LANG"] {
        if let Ok(value) = std::env::var(key) {
            for part in value.split(':') {
                let part = part.trim();
                if !part.is_empty() {
                    out.push(part.to_string());
                }
            }
        }
    }
    out
}

/// Extracts locale values from a `LANG=ru_RU.UTF-8` style config file.
#[cfg_attr(not(target_os = "linux"), allow(dead_code))]
fn values_from_conf(text: &str) -> Vec<String> {
    let mut out = Vec::new();
    for line in text.lines() {
        let line = line.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let Some((key, value)) = line.split_once('=') else {
            continue;
        };
        let key = key.trim();
        if !matches!(key, "LANGUAGE" | "LC_ALL" | "LC_MESSAGES" | "LANG") {
            continue;
        }
        let value = value.trim().trim_matches(|c| c == '"' || c == '\'');
        for part in value.split(':') {
            let part = part.trim();
            if !part.is_empty() {
                out.push(part.to_string());
            }
        }
    }
    out
}

#[cfg(target_os = "windows")]
fn windows_locale() -> Vec<String> {
    let mut buf = [0u16; 85];
    let len = unsafe { windows::Win32::Globalization::GetUserDefaultLocaleName(&mut buf) };
    if len <= 0 {
        return Vec::new();
    }
    let end = buf.iter().position(|c| *c == 0).unwrap_or(buf.len());
    String::from_utf16(&buf[..end])
        .map(|tag| vec![tag])
        .unwrap_or_default()
}

#[cfg(target_os = "linux")]
fn linux_locales() -> Vec<String> {
    let mut out = Vec::new();
    for path in ["/etc/locale.conf", "/etc/default/locale"] {
        if let Ok(text) = std::fs::read_to_string(path) {
            out.extend(values_from_conf(&text));
        }
    }
    out
}

#[cfg(target_os = "macos")]
fn macos_locales() -> Vec<String> {
    let mut out = Vec::new();
    // The macOS UI language lives in the global defaults, not in the process
    // environment (a Finder-launched app usually has LANG unset).
    if let Ok(locale) = run_defaults(&["read", "-g", "AppleLocale"]) {
        out.push(locale);
    }
    if let Ok(languages) = run_defaults(&["read", "-g", "AppleLanguages"]) {
        for part in languages.split(',') {
            let cleaned = part
                .trim()
                .trim_matches(|c| c == '(' || c == ')' || c == '"');
            if !cleaned.is_empty() {
                out.push(cleaned.to_string());
            }
        }
    }
    out
}

#[cfg(target_os = "macos")]
fn run_defaults(args: &[&str]) -> Result<String, std::io::Error> {
    let output = std::process::Command::new("defaults").args(args).output()?;
    if !output.status.success() {
        return Err(std::io::Error::other("defaults failed"));
    }
    Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn maps_supported_locale_tags() {
        assert_eq!(map_locale("ru_RU.UTF-8"), Some("ru"));
        assert_eq!(map_locale("ru"), Some("ru"));
        assert_eq!(map_locale("uk-UA"), Some("uk"));
        assert_eq!(map_locale("de-DE"), Some("de"));
        assert_eq!(map_locale("fr_FR.UTF-8"), Some("fr"));
        assert_eq!(map_locale("es-ES"), Some("es"));
        assert_eq!(map_locale("it-IT"), Some("it"));
        assert_eq!(map_locale("pt_BR.UTF-8"), Some("pt"));
        assert_eq!(map_locale("pl-PL"), Some("pl"));
        assert_eq!(map_locale("tr-TR"), Some("tr"));
        assert_eq!(map_locale("ja_JP.UTF-8"), Some("ja"));
        assert_eq!(map_locale("ko-KR"), Some("ko"));
        assert_eq!(map_locale("en_US.UTF-8"), Some("en"));
    }

    #[test]
    fn maps_chinese_variants_to_simplified() {
        assert_eq!(map_locale("zh-CN"), Some("zh-cn"));
        assert_eq!(map_locale("zh_CN.UTF-8"), Some("zh-cn"));
        assert_eq!(map_locale("zh-Hans-CN"), Some("zh-cn"));
        assert_eq!(map_locale("zh-TW"), Some("zh-cn"));
    }

    #[test]
    fn ignores_unsupported_and_empty_locales() {
        assert_eq!(map_locale(""), None);
        assert_eq!(map_locale("C"), None);
        assert_eq!(map_locale("POSIX"), None);
        assert_eq!(map_locale("cs_CZ.UTF-8"), None);
        assert_eq!(map_locale("ar_EG"), None);
        assert_eq!(map_locale("sr_RS@latin"), None);
    }

    #[test]
    fn picks_first_supported_from_language_list() {
        assert_eq!(pick_from_list("cs:uk:en"), Some("uk"));
        assert_eq!(pick_from_list("en_US"), Some("en"));
        assert_eq!(pick_from_list("nl:sv"), None);
    }

    #[test]
    fn parses_locale_conf_values() {
        let text = "# comment\nLANG=\"ru_RU.UTF-8\"\nLANGUAGE=de:en\n";
        assert_eq!(values_from_conf(text), vec!["ru_RU.UTF-8", "de", "en"]);
    }
}
