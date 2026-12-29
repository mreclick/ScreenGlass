# ScreenGlass 0.1.11

A new annotation tool and download counters on the website.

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

## Fixed

- **Beautify on Copy.** With Beautify turned on, Copy (Ctrl+C) used to put a rectangular
  image on the clipboard while Save wrote rounded corners. Copy now applies the same
  Beautify rounding as Save and Share, so copying without saving gives the same rounded
  image.

## Downloads

- **macOS** - `arm64` and `x86_64` builds as `.dmg`, `.zip` and `Portable.tar.gz`
- **Linux** - `.AppImage`, `.deb` and `.rpm`; OCR is bundled, no extra package needed
- **Windows** - `Setup.exe` installer and a portable `.zip`

`SHA256SUMS.txt` lists checksums for every asset. Assets are ordered macOS -> Linux -> Windows.
