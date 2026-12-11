# SWARA Roadmap

SWARA builds atop the upstream Sonora Rust + GPUI foundation while evolving its own visual polish, Windows experience, and intelligent discovery tools.

## Completed in Initial Release
- [x] Complete 34-crate Rust & GPUI workspace covering playback, DSP, lyrics, storage, and provider adapters.
- [x] Original **SWARA** geometric soundwave identity (`assets/icon.svg`, `.ico`, `.icns`, Linux PNGs, tray templates).
- [x] SWARA Obsidian-Violet-Teal dark design system (`#090B10` / `#11151D` / `#191F2A`, `#A78BFA` + `#36DCC0` accents) in `crates/ui/src/theme.rs`.
- [x] Application, binary (`swara`), CLI (`swara`), URL scheme (`swara://`), storage/cache paths, and Fluent translations across 21 languages.
- [x] Windows Inno Setup installer (`packaging/windows/swara.iss`), Linux `.desktop`/Flatpak/AUR/Nix configs, macOS `Info.plist`, and GitHub Actions CI/Release workflows.
- [x] GPL-3.0-or-later licensing, upstream attribution, and technical documentation suite.

## Planned Enhancements
- [ ] **SWARA Discover & Mood Collections**: Native personalized home shelves combining listening history, local library tags, and cross-provider mixes.
- [ ] **SWARA Themes Gallery**: Curated community theme presets aligned with SWARA's Obsidian/Violet/Teal aesthetic alongside existing built-in themes (Catppuccin, Nord, Dracula, Gruvbox, Rosé Pine, Solarized).
- [ ] **Optional SWARA AI Search & Curation**: Bring-your-own API key natural-language playlist and mood recommendations with an offline rule-based fallback.
- [ ] **Windows Signed Builds & Auto-Update Releases**: Tagged CI release artifacts (`SWARA-Setup.exe`, portable `.exe`, macOS `.dmg`, Linux `.AppImage` / `.flatpak`).
