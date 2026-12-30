# ScreenGlass 0.1.12

The interface now speaks 13 languages, and the update notice moved into the capture overlay.

## Added

- **Interface language.** Settings → Application now has an **Interface language** list
  with 13 languages, every one written in its own language:

  English, Русский, Українська, Deutsch, Français, Español, Italiano, Português, Polski,
  Türkçe, 中文, 日本語, 한국어.

  The whole interface follows the choice immediately — menu, settings, the capture overlay
  toolbar and side panel, notifications and the update notice — and the choice is saved in
  `settings.json`.
- **First-run language detection.** Until you pick a language yourself, ScreenGlass takes
  it from the system: Windows via `GetUserDefaultLocaleName`, macOS via
  `AppleLocale` / `AppleLanguages`, Linux via `LANGUAGE`, `LC_ALL`, `LC_MESSAGES`, `LANG` and
  `/etc/locale.conf` / `/etc/default/locale`. If the system language is one of the 13, it is
  selected automatically; otherwise the interface is English.

## Fixed

- **Update notification.** The notice is now drawn inside the capture overlay as a
  clickable toast in the bottom-left corner, in the same style as "Text copied"; the
  separate always-on-top window is removed. It stays at the bottom for the whole capture,
  never disappears by itself, and other notifications («Text copied» and similar) appear
  above it instead of pushing it up.
- The bottom of the menu shows a single clickable line about the available update, and the
  update check waits for a live GitHub lookup when nothing is cached yet, so the notice
  shows up already on the first capture.
