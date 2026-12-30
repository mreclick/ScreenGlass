use std::fs;
use std::path::PathBuf;

use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Manager};

pub const DEFAULT_HOTKEY: &str = "Alt+Q";

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct Settings {
    /// Global hotkey accelerator, e.g. `Alt+Q`.
    pub hotkey: String,
    /// Google Translate target language code.
    pub translate_target: String,
    /// Translation provider: `google`, `mymemory`, `deepl` or `yandex`.
    pub translate_provider: String,
    /// API key for providers that need one (DeepL, Yandex). Stored locally only.
    pub translate_api_key: String,
    /// Preferred OCR language (`auto` lets the OS decide).
    pub ocr_language: String,
    /// Upload the selection to ocr.space when the local engine cannot read it
    /// (missing language pack, or no text found at all).
    pub ocr_web_fallback: bool,
    /// Optional free ocr.space API key. Empty uses their public test key.
    pub ocr_api_key: String,
    /// Launch ScreenGlass when the user signs in.
    pub autostart: bool,
    /// Copy result to clipboard after saving.
    pub copy_after_save: bool,
    /// Export format: `png` or `jpeg`.
    pub image_format: String,
    /// Add padding / rounded corners / shadow on export.
    pub beautify: bool,
    /// UI language: one of `en`, `ru`, `uk`, `de`, `fr`, `es`, `it`, `pt`,
    /// `pl`, `tr`, `zh-cn`, `ja`, `ko`. The internal value `auto` means "not
    /// chosen yet": on load it is replaced by the system language.
    pub ui_language: String,
    /// Custom save directory (falls back to the Pictures folder).
    pub save_dir: Option<String>,
    /// Whether the tray icon opens the glass panel on left click.
    pub panel_on_left_click: bool,
    /// Font for translated text: `pixel`, `system` or `andy`.
    /// Chinese, Japanese and Korean always keep their Noto fonts.
    pub translate_font: String,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            hotkey: DEFAULT_HOTKEY.to_string(),
            translate_target: "ru".to_string(),
            translate_provider: "google".to_string(),
            translate_api_key: String::new(),
            ocr_language: "auto".to_string(),
            ocr_web_fallback: true,
            ocr_api_key: String::new(),
            autostart: false,
            copy_after_save: false,
            image_format: "png".to_string(),
            beautify: false,
            ui_language: "auto".to_string(),
            save_dir: None,
            panel_on_left_click: true,
            translate_font: "pixel".to_string(),
        }
    }
}

impl Settings {
    pub fn normalize(&mut self) {
        if self.hotkey.trim().is_empty() {
            self.hotkey = DEFAULT_HOTKEY.to_string();
        }
        if self.image_format != "png" && self.image_format != "jpeg" {
            self.image_format = "png".to_string();
        }
        if self.translate_target.trim().is_empty() {
            self.translate_target = "ru".to_string();
        }
        let ui_language = self.ui_language.trim().to_lowercase();
        self.ui_language = match ui_language.as_str() {
            "auto" | "en" | "ru" | "uk" | "de" | "fr" | "es" | "it" | "pt" | "pl" | "tr"
            | "zh-cn" | "ja" | "ko" => ui_language,
            _ => "auto".to_string(),
        };
        if self.ocr_language.trim().is_empty() {
            self.ocr_language = "auto".to_string();
        }
        let provider = self.translate_provider.trim().to_lowercase();
        self.translate_provider = match provider.as_str() {
            "google" | "mymemory" | "deepl" | "yandex" => provider,
            _ => "google".to_string(),
        };
        self.translate_api_key = self.translate_api_key.trim().to_string();
        self.ocr_api_key = self.ocr_api_key.trim().to_string();
        let font = self.translate_font.trim().to_lowercase();
        self.translate_font = match font.as_str() {
            "system" | "andy" => font,
            _ => "pixel".to_string(),
        };
    }

    /// Resolves `auto` (first launch: no language chosen yet) to the system
    /// language when ScreenGlass translates it, otherwise to English.
    /// Returns `true` when the stored value changed.
    pub fn resolve_ui_language(&mut self) -> bool {
        if self.ui_language != "auto" {
            return false;
        }
        self.ui_language = crate::locale::detect_system_language()
            .unwrap_or("en")
            .to_string();
        true
    }
}

pub fn settings_path(app: &AppHandle) -> PathBuf {
    app.path()
        .app_config_dir()
        .unwrap_or_else(|_| PathBuf::from("."))
        .join("settings.json")
}

pub fn load(app: &AppHandle) -> Settings {
    let path = settings_path(app);
    let mut settings: Settings = match fs::read_to_string(&path) {
        Ok(raw) => serde_json::from_str(&raw).unwrap_or_default(),
        Err(_) => Settings::default(),
    };
    settings.normalize();
    // First run (or after choosing "Auto"): pick the interface language from
    // the OS when it is one of ours and remember that choice.
    if settings.resolve_ui_language() {
        let _ = save(app, &settings);
    }
    settings
}

pub fn save(app: &AppHandle, settings: &Settings) -> Result<(), String> {
    let path = settings_path(app);
    if let Some(dir) = path.parent() {
        fs::create_dir_all(dir)
            .map_err(|e| format!("Could not create the settings folder: {e}"))?;
    }
    let json = serde_json::to_string_pretty(settings)
        .map_err(|e| format!("Could not serialise settings: {e}"))?;
    fs::write(&path, json).map_err(|e| format!("Could not save settings: {e}"))?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn defaults_match_contract() {
        let s = Settings::default();
        assert_eq!(s.hotkey, "Alt+Q");
        assert_eq!(s.translate_target, "ru");
        assert_eq!(s.image_format, "png");
        assert!(!s.autostart);
        assert!(s.ocr_web_fallback);
    }

    #[test]
    fn normalize_repairs_invalid_values() {
        let mut s = Settings {
            hotkey: "   ".into(),
            image_format: "bmp".into(),
            translate_target: "".into(),
            ui_language: "xx".into(),
            ocr_language: "".into(),
            ..Settings::default()
        };
        s.normalize();
        assert_eq!(s.hotkey, "Alt+Q");
        assert_eq!(s.image_format, "png");
        assert_eq!(s.translate_target, "ru");
        assert_eq!(s.ui_language, "auto");
        assert_eq!(s.ocr_language, "auto");
        assert_eq!(s.translate_font, "pixel");
    }

    #[test]
    fn translate_font_accepts_only_known_values() {
        let mut s = Settings {
            translate_font: "Comic Sans".into(),
            ..Settings::default()
        };
        s.normalize();
        assert_eq!(s.translate_font, "pixel");
        s.translate_font = "ANDY".into();
        s.normalize();
        assert_eq!(s.translate_font, "andy");
    }

    #[test]
    fn ui_language_accepts_all_translation_languages() {
        for code in [
            "auto", "en", "ru", "uk", "de", "fr", "es", "it", "pt", "pl", "tr", "zh-CN", "ja", "ko",
        ] {
            let mut s = Settings {
                ui_language: code.into(),
                ..Settings::default()
            };
            s.normalize();
            assert_eq!(s.ui_language, code.to_lowercase());
        }
    }

    #[test]
    fn auto_ui_language_resolves_to_a_supported_code() {
        let mut s = Settings {
            ui_language: "auto".into(),
            ..Settings::default()
        };
        assert!(s.resolve_ui_language());
        assert!(
            ["en", "ru", "uk", "de", "fr", "es", "it", "pt", "pl", "tr", "zh-cn", "ja", "ko"]
                .contains(&s.ui_language.as_str()),
            "unexpected language {}",
            s.ui_language
        );
        assert!(!s.resolve_ui_language(), "resolution happens only once");
    }

    #[test]
    fn partial_json_is_upgraded_with_defaults() {
        let s: Settings = serde_json::from_str(r#"{"hotkey":"Ctrl+Shift+5"}"#).unwrap();
        assert_eq!(s.hotkey, "Ctrl+Shift+5");
        assert_eq!(s.translate_target, "ru");
        assert_eq!(s.image_format, "png");
    }
}
