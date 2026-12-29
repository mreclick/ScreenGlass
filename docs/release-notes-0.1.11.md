# ScreenGlass 0.1.11

A new annotation tool, download counters on the website and a round of fixes.

> This release has been updated with a few more fixes after it was first
> published - no new release was created for them because the changes are small:
> this release note is the single place where 0.1.11 is documented.

## Added

- **Rectangle tool.** The capture overlay toolbar now has a rectangle button (shortcut
  `R`). Pick it, drag from one corner to the opposite one inside the selected region and
  you get a rectangle outline in the current colour and thickness. It works with the
  thickness slider, undo/redo, and is included in copied, saved and shared images just
  like the pen and arrow annotations.
- **Download counters on the website.** The download section now shows how many times
  ScreenGlass has been downloaded from GitHub Releases: the total across all releases next
  to the latest version, and a count for the latest Windows, macOS and Linux builds near
  the download buttons. Numbers come straight from the GitHub Releases API
  (`download_count` of the release assets) through the website's `/api/release` endpoint.

## Optimized

- **Faster start-up and lighter working set.** The update check runs once in the
  background at launch and is cached for 30 minutes, so the tray icon, the menu and
  every capture stay instant even without internet access. The panel no longer does
  extra work on every focus change, and the capture path allocates less per shot.
- **Quieter updates.** A single lightweight check replaces several repeated GitHub
  requests; the tray menu is rebuilt only when the update state actually changes.

## Fixed

- **Beautify on Copy.** With Beautify turned on, Copy (Ctrl+C) used to put a rectangular
  image on the clipboard while Save wrote rounded corners. Copy now applies the same
  Beautify rounding as Save and Share, so copying without saving gives the same rounded
  image.
- **Update notification.** When a newer release is published on GitHub, every capture
  now shows a small error-style toast in the bottom-left corner of the primary monitor
  (click it to open the release page, or it disappears after a few seconds). It can be
  dismissed on its own and never blocks the capture overlay.
- **Launch at login.** The Windows Run entry is registered with `--tray`, and older
  entries are rewritten on start-up, so ScreenGlass no longer opens the menu window at
  sign-in: it starts in the tray and opens the menu only when an update is waiting.

## Downloads

- **macOS** - `arm64` and `x86_64` builds as `.dmg`, `.zip` and `Portable.tar.gz`
- **Linux** - `.AppImage`, `.deb` and `.rpm`; OCR is bundled, no extra package needed
- **Windows** - `Setup.exe` installer and a portable `.zip`

`SHA256SUMS.txt` lists checksums for every asset. Assets are ordered macOS -> Linux -> Windows.
