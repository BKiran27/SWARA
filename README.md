<div align="center">

<img src=".github/readme-icon.svg" alt="SWARA" width="112" height="112" />

# SWARA

### Every Sound. One Universe.

**Maintained by [Basavakiran (BKiran27)](https://github.com/BKiran27)**

A fast, native, cross-platform desktop music application built with **Rust** and **GPUI**.

[**Official Website**](https://bkiran27.github.io/SWARA/) · [**Web Player**](https://bkiran27.github.io/SWARA/player/) · [**Download Portal**](https://bkiran27.github.io/SWARA/downloads/) · [**Screenshots**](https://bkiran27.github.io/SWARA/screenshots/) · [**Documentation**](https://bkiran27.github.io/SWARA/docs/) · [**FAQ**](https://bkiran27.github.io/SWARA/faq/)

[![CI](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml/badge.svg)](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml)
[![Pages](https://github.com/BKiran27/SWARA/actions/workflows/pages.yml/badge.svg)](https://github.com/BKiran27/SWARA/actions/workflows/pages.yml)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPLv3%2B-A78BFA.svg)](./COPYING)

</div>

---

## Product Overview

**SWARA** unifies cloud streaming platforms, self-hosted media servers, and local high-resolution audio inside one sleek, native desktop workstation.

The companion **[Web Player](https://bkiran27.github.io/SWARA/player/)** is an installable, offline-capable browser player for local audio files. Selected files stay on the device; playback formats depend on browser support.

Engineered around SWARA's Obsidian-Violet-Teal design system (`#090B10` canvas, `#11151D` chrome, `#191F2A` elevated surfaces, `#A78BFA` violet and `#36DCC0` teal accents), SWARA eliminates browser wrappers and Chromium bloat while delivering low-latency DSP, GPU-accelerated rendering, and deep platform integration.

## Distinctive Experiences

| Pillar | Capabilities |
| --- | --- |
| **SWARA Discover** | Personalized music discovery shelves, new releases from followed artists, curated radio, and cross-provider search. |
| **SWARA Pulse** | Immersive fullscreen Now Playing mode, GPU audio spectrum visualizer, dynamic album-art backdrops, and word-synced karaoke lyrics. |
| **SWARA Flow** | Flexible playlists, smart playlists, queue radio autoplay, shuffle/repeat modes, and drag-and-drop queue curation. |
| **SWARA Studio** | 10-band parametric equalizer, preamp control, AutoEQ headphone profile imports, speed/pitch adjustment, resampling, and per-device rules. |
| **SWARA Connect** | Shared listening rooms (`SWARA Sessions`), live Discord Rich Presence, Spotify Connect, Jellyfin remote control, Google Cast, and Last.fm / ListenBrainz / Libre.fm / Maloja scrobbling. |
| **SWARA Library** | Fast local folder scanning, artist & album views, filterable tables, favorites, listening history, embedded tag editing (`lofty`), and M3U/M3U8 import & export. |

## Download & Installation

Visit the **[SWARA Download Portal](https://bkiran27.github.io/SWARA/downloads/)** or **[GitHub Releases](https://github.com/BKiran27/SWARA/releases)** for verified releases and `SHA256SUMS` verification:

- **Windows 11 / 10 (Primary Target):** `SWARA-Setup.exe` (Inno Setup x64 installer), `SWARA-Setup-arm64.exe`, and portable Windows executables.
- **macOS & Linux:** Verified release bundles and packages (`macOS .dmg`, `Linux .AppImage`, `.flatpak`, AUR `swara-bin`, and Nix flake) appear on GitHub Releases automatically as tagged builds publish.

## Supported Music Services

| Category | Integrations | Notes |
| --- | --- | --- |
| **Streaming Platforms** | Spotify, Apple Music, YouTube Music, TIDAL, Deezer, SoundCloud | Official user sign-inflows; active subscriptions / user-consented browser Widevine CDM required where mandated by the service |
| **Self-Hosted Servers** | Jellyfin, Plex, Subsonic / Navidrome / Gonic | Server URL + user authentication / API tokens |
| **Local Audio** | MP3, FLAC, M4A/AAC, OGG, Opus, WAV, AIFF, WebM, MKA, WavPack, APE | Folder scanning, tag editor, M3U playlists, local encrypted playback cache |

## Building from Source (Windows 11 Primary)

1. Install **Visual Studio 2022 Build Tools** with the **Desktop development with C++** workload (MSVC `link.exe`/`cl.exe` + Windows 11 SDK).
2. Install **Rust** (`winget install Rustlang.Rustup`). Cargo picks up the pinned `1.100.0` toolchain from [`rust-toolchain.toml`](./rust-toolchain.toml).
3. Build and test inside **Developer PowerShell for VS 2022**:

```powershell
git clone https://github.com/BKiran27/SWARA.git
cd SWARA
cargo test --workspace --locked
cargo build --release --locked --package swara
```

See **[docs/WINDOWS_SETUP.md](./docs/WINDOWS_SETUP.md)** for Inno Setup installer packaging and **[docs/BUILD.md](./docs/BUILD.md)** for Linux and macOS instructions.

## Documentation & Governance

- **Maintainer:** Basavakiran (`BKiran27`) — <https://github.com/BKiran27/SWARA>
- **Portal Routes:** [Features](https://bkiran27.github.io/SWARA/features/) · [Screenshots](https://bkiran27.github.io/SWARA/screenshots/) · [Downloads](https://bkiran27.github.io/SWARA/downloads/) · [Docs](https://bkiran27.github.io/SWARA/docs/) · [FAQ](https://bkiran27.github.io/SWARA/faq/)
- **Guides:** [Architecture](./docs/ARCHITECTURE.md) · [Windows Setup](./docs/WINDOWS_SETUP.md) · [Providers](./docs/PROVIDERS.md) · [CLI](./crates/cli/README.md) · [Roadmap](./docs/ROADMAP.md) · [Privacy](./docs/PRIVACY.md)
- **Project Policies:** [Contributing](./CONTRIBUTING.md) · [Security Policy](./SECURITY.md)

## Localization

SWARA ships with Fluent translations across 21 languages:

<!-- i18n:start -->

| Language | Translated | Coverage |
| --- | --- | --- |
| English (`en-US`) | 1684/1684 | 100% |
| Deutsch (`de`) | 1441/1684 | 86% |
| Español (`es`) | 1479/1684 | 88% |
| Català (`ca`) | 1448/1684 | 86% |
| Français (`fr`) | 1415/1684 | 84% |
| Italiano (`it`) | 1415/1684 | 84% |
| Bahasa Indonesia (`id`) | 1600/1684 | 95% |
| 日本語 (`ja`) | 1415/1684 | 84% |
| 한국어 (`ko`) | 1665/1684 | 99% |
| Русский (`ru`) | 1485/1684 | 88% |
| Українська (`uk`) | 1434/1684 | 85% |
| Polski (`pl`) | 1415/1684 | 84% |
| Čeština (`cs`) | 1516/1684 | 90% |
| Português (Brasil) (`pt-BR`) | 1415/1684 | 84% |
| Português (Portugal) (`pt-PT`) | 1415/1684 | 84% |
| 简体中文 (`zh-CN`) | 1415/1684 | 84% |
| 繁體中文 (`zh-TW`) | 1600/1684 | 95% |
| Türkçe (`tr`) | 1415/1684 | 84% |
| Shqip (`sq`) | 1415/1684 | 84% |
| Tiếng Việt (`vi`) | 1415/1684 | 84% |
| فارسی (`fa`) | 1512/1684 | 90% |

<!-- i18n:end -->

## Troubleshooting

- **Settings & Logs:** Settings live at `%APPDATA%\swara\settings.toml` (Windows), `~/.config/swara/settings.toml` (Linux), or `~/Library/Application Support/swara/settings.toml` (macOS). Run with `SWARA_LOG=debug` to write verbose diagnostics to `swara.log`.
- **GPU Blur Toggle:** Set `SWARA_BLUR=0` if GPU backdrop blur causes rendering issues on older drivers.

## License & Legal Notices

SWARA is free software licensed under the **GNU General Public License v3.0 or later ([`COPYING`](./COPYING))**.

- **SWARA** — Copyright © 2026 Basavakiran (`BKiran27`) (<https://github.com/BKiran27/SWARA>).
- **Upstream Attribution & Notices:** Required copyright notices, GPL-3.0 modification disclosures, and third-party dependency attributions are maintained in [`NOTICE`](./NOTICE), [`docs/LICENSING.md`](./docs/LICENSING.md), and [`docs/THIRD-PARTY.md`](./docs/THIRD-PARTY.md).
