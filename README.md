<div align="center">

<img src=".github/readme-icon.svg" alt="SWARA" width="112" height="112" />

# SWARA

### Every Sound. One Universe.

**A fast, native, cross-platform music application built in Rust with GPU-accelerated rendering.**

[**Website**](https://bkiran27.github.io/SWARA/) · [**Download Portal**](https://bkiran27.github.io/SWARA/downloads/) · [**GitHub Releases**](https://github.com/BKiran27/SWARA/releases) · [**Documentation**](https://bkiran27.github.io/SWARA/docs/)

[![CI](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml/badge.svg)](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml)
[![Pages](https://github.com/BKiran27/SWARA/actions/workflows/pages.yml/badge.svg)](https://github.com/BKiran27/SWARA/actions/workflows/pages.yml)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPLv3%2B-A78BFA.svg)](./COPYING)

</div>

---

## Product Overview

**SWARA** brings your cloud streaming services, self-hosted media servers, and local music collection together inside a single native desktop workstation.

Crafted in **Rust** and **GPUI**, SWARA pairs a responsive low-latency audio engine with an obsidian-and-violet dark aesthetic (`#090B10` canvas, `#11151D` chrome, `#191F2A` elevated surfaces, `#A78BFA` violet and `#36DCC0` teal accents), adaptive album artwork backdrops, and real-time audio visualization.

## Key Features

- **Unified Streaming & Local Library:** Connect **Spotify**, **Apple Music**, **YouTube Music**, **TIDAL**, **Deezer**, **SoundCloud**, **Jellyfin**, **Plex**, **Subsonic / OpenSubsonic**, and local folders in one unified library.
- **Audiophile Audio Pipeline:** Gapless playback, playback speed and pitch control, **10-band parametric equalizer** with **AutoEQ** headphone profiles, customizable output device selection, resampling controls, and bit-perfect / direct output modes where supported.
- **Synchronized Lyrics & Karaoke:** Support for timestamped LRC and TTML files, word-by-word karaoke highlighting, background vocal tracks, and romanized lyric lines.
- **SWARA Sessions & Social:** Shared listening rooms (`SWARA Sessions`), live **Discord Rich Presence**, and automatic scrobbling to **Last.fm**, **ListenBrainz**, **Libre.fm**, and **Maloja**.
- **Power-User Workflow:** Full CLI (`swara`), shell completions (`bash`, `zsh`, `fish`), M3U/M3U8 import & export, built-in tag editor, keyboard shortcuts, and 21 languages via Fluent localization.

## Download & Installation

Visit the **[SWARA Download Portal](https://bkiran27.github.io/SWARA/downloads/)** or **[GitHub Releases](https://github.com/BKiran27/SWARA/releases)** to get the latest verified builds:

| Platform | Architecture | Package Formats |
| --- | --- | --- |
| **Windows 11 / 10** (Primary) | `x64`, `ARM64` | `SWARA-Setup.exe` (Inno Setup installer), portable `.exe` |
| **macOS 11+** | Universal (`Apple Silicon` + `Intel`) | `.dmg` / `SWARA.app` |
| **Linux** | `x86_64`, `aarch64` | `.AppImage`, `.flatpak`, AUR (`swara-bin`), Nix flake |

> Releases are built automatically through GitHub Actions and published directly on GitHub Releases with SHA-256 checksums.

## Supported Music Services

| Category | Services | Requirements |
| --- | --- | --- |
| **Streaming Platforms** | Spotify, Apple Music, YouTube Music, TIDAL, Deezer, SoundCloud | Official user login; active subscription / browser Widevine CDM where mandated by the provider |
| **Self-Hosted Servers** | Jellyfin, Plex, Subsonic / Navidrome / Gonic | User server URL and account credentials / tokens |
| **Local Music** | MP3, FLAC, M4A/AAC, OGG, Opus, WAV, AIFF, WebM, MKA, WavPack, APE | Local folders & M3U playlists |

## Building from Source

### Windows 11 (Primary Development Target)

1. Install **Visual Studio 2022 Build Tools** with the **Desktop development with C++** workload (MSVC `link.exe`/`cl.exe` + Windows 11 SDK).
2. Install **Rust** (`winget install Rustlang.Rustup`). Cargo automatically selects the toolchain pinned in [`rust-toolchain.toml`](./rust-toolchain.toml).
3. Inside **Developer PowerShell for VS 2022**:

```powershell
git clone https://github.com/BKiran27/SWARA.git
cd SWARA
cargo test --workspace --locked
cargo build --release --locked --package swara
```

See **[docs/WINDOWS_SETUP.md](./docs/WINDOWS_SETUP.md)** for full Windows & Inno Setup packaging steps, and **[docs/BUILD.md](./docs/BUILD.md)** for Linux and macOS build instructions.

## Documentation & Links

- **[Website](https://bkiran27.github.io/SWARA/)** · **[Downloads](https://bkiran27.github.io/SWARA/downloads/)** · **[Docs Hub](https://bkiran27.github.io/SWARA/docs/)**
- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Windows 11 Build & Installer Guide](./docs/WINDOWS_SETUP.md)
- [Cross-Platform Build Guide](./docs/BUILD.md)
- [Music Providers & Integrations](./docs/PROVIDERS.md)
- [Command-Line Interface (`swara` CLI)](./crates/cli/README.md)
- [Roadmap](./docs/ROADMAP.md)
- [Privacy Policy](./docs/PRIVACY.md)

## Localization

SWARA supports 21 languages via Fluent localization (`assets/i18n/*`):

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

- **Settings location:** `%APPDATA%\swara\settings.toml` (Windows), `~/.config/swara/settings.toml` (Linux), `~/Library/Application Support/swara/settings.toml` (macOS).
- **Diagnostic logs:** Run with `SWARA_LOG=debug` and inspect `%LOCALAPPDATA%\swara\swara.log` (Windows), `~/.local/state/swara/swara.log` (Linux), or `~/Library/Caches/swara/swara.log` (macOS).
- **Renderer fallback:** Set `SWARA_BLUR=0` if GPU backdrop blur causes artifacts on older graphics drivers.

## Contributing

Contributions are welcome! Please read [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md) and [`AGENTS.md`](./AGENTS.md), then validate your changes before opening a pull request:

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
```

## License & Legal Notice

SWARA is free software licensed under the **GNU General Public License v3.0 or later ([`COPYING`](./COPYING))**.

- **SWARA** — Copyright © 2026 BKiran27 & SWARA Contributors (<https://github.com/BKiran27/SWARA>)
- See [`NOTICE`](./NOTICE), [`docs/LICENSING.md`](./docs/LICENSING.md), and [`docs/THIRD-PARTY.md`](./docs/THIRD-PARTY.md) for required copyright notices, third-party dependency attributions, and upstream Sonora (`sonorahq/sonora`, Copyright © 2026 Sonora Contributors) GPL-3.0-or-later origin disclosures.
