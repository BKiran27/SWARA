<div align="center">

<img src=".github/readme-icon.svg" alt="SWARA" width="112" height="112" />

# SWARA

### Every Sound. One Universe.

A native, cross-platform desktop music client built with **Rust** and **GPUI**, rebranded and tailored from [Sonora](https://github.com/sonorahq/sonora).

[![CI](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml/badge.svg)](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPLv3%2B-A78BFA.svg)](./COPYING)

</div>

---

## Overview

**SWARA** unites cloud streaming services, self-hosted music servers, local audio libraries, synchronized lyrics, parametric equalization, and collaborative playback inside a single fast, native desktop application.

Built around the **SWARA Design System** (`#090B10` deep obsidian background, `#11151D` secondary panels, `#191F2A` elevated surfaces, `#A78BFA` violet primary accent, and `#36DCC0` teal secondary accent), SWARA preserves upstream Sonora's 34-crate Rust workspace architecture while transforming its visual identity, packaging, and documentation.

> [!NOTE]
> **Unofficial Client & Upstream Attribution:** SWARA is an independent community fork of [sonorahq/sonora](https://github.com/sonorahq/sonora), distributed under GPL-3.0-or-later. It is not affiliated with upstream Sonora or any streaming service. See [docs/LICENSING.md](./docs/LICENSING.md).

## Features

- **Unified Music Sources:** Switch seamlessly between **Spotify**, **Apple Music**, **YouTube Music**, **TIDAL**, **Deezer**, **SoundCloud**, **Jellyfin**, **Plex**, **Subsonic / OpenSubsonic**, and your **Local Music Library**.
- **Native GPUI Performance:** GPU-accelerated rendering via DirectX/Vulkan/Metal with frosted blur chrome, real-time FFT audio visualizer, and adaptive album-art tinting.
- **High-Resolution Audio Pipeline:** Gapless playback, playback speed/pitch control, **10-band parametric EQ + AutoEQ profiles**, audio device selection, exclusive/bit-perfect modes where supported, and local M3U/tag management (`lofty`).
- **Live Synchronized Lyrics:** LRC and TTML support, word-by-word karaoke highlighting, romanized lines, and multi-line background vocals.
- **SWARA Sessions & Integrations:** Collaborative listening sessions, **Discord Rich Presence**, **Last.fm / ListenBrainz / Libre.fm / Maloja** scrobbling, native media controls (Windows Taskbar ThumbBar & SMTC, macOS Now Playing, Linux MPRIS2), and a full CLI (`swara`).
- **21 Languages:** Fluent localization across English, German, Spanish, Catalan, French, Italian, Indonesian, Japanese, Korean, Russian, Ukrainian, Polish, Czech, Portuguese (BR/PT), Chinese (Simplified/Traditional), Turkish, Albanian, Vietnamese, and Persian.

## Supported Operating Systems

| OS | Architectures | Status |
| --- | --- | --- |
| **Windows 11 / 10** | `x86_64-pc-windows-msvc`, `aarch64-pc-windows-msvc` | Primary target (`SWARA-Setup.exe` via Inno Setup + portable `.exe`) |
| **Linux** | `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu` | AppImage, Flatpak, AUR (`swara-bin`), Nix flake |
| **macOS 11+** | Universal (`aarch64-apple-darwin` + `x86_64-apple-darwin`) | `.app` / `.dmg` bundle |

## Installation

Pre-built binaries and installers are produced through GitHub Actions CI/Release workflows (see [Releases](https://github.com/BKiran27/SWARA/releases) once tagged). To build from source on your machine, follow the guides below.

## Development Setup & Building

### Windows 11 (Primary)

1. Install **Visual Studio 2022 Build Tools** with the **Desktop development with C++** workload (MSVC v143+ `link.exe`/`cl.exe` + Windows 11 SDK).
2. Install **Rust** (`winget install Rustlang.Rustup`). The pinned toolchain (`1.100.0`) in [`rust-toolchain.toml`](./rust-toolchain.toml) is picked up automatically.
3. Run inside **Developer PowerShell for VS 2022**:

```powershell
git clone https://github.com/BKiran27/SWARA.git
cd SWARA
cargo test --workspace --locked
cargo build --release --locked --package swara
```

Detailed Windows setup & Inno Setup installer instructions: **[docs/WINDOWS_SETUP.md](./docs/WINDOWS_SETUP.md)**.  
Linux & macOS instructions: **[docs/BUILD.md](./docs/BUILD.md)**.

## Configuration & Troubleshooting

- **Settings file:**
  - Windows: `%APPDATA%\swara\settings.toml`
  - Linux: `~/.config/swara/settings.toml`
  - macOS: `~/Library/Application Support/swara/settings.toml`
- **Log file (`SWARA_LOG=debug` for verbose logs):**
  - Windows: `%LOCALAPPDATA%\swara\swara.log`
  - Linux: `~/.local/state/swara/swara.log`
  - macOS: `~/Library/Caches/swara/swara.log`
- **URL Scheme:** SWARA handles `swara://` (plus `spotify:`, `deezer:`, `tidal:`, and legacy `sonora://` links for backwards compatibility).
- **Audio / Renderer issues:** Set `SWARA_BLUR=0` if GPU backdrop blur causes issues on older drivers. See [docs/PROVIDERS.md](./docs/PROVIDERS.md) for provider authentication details.

## Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [Cross-Platform Build Guide](./docs/BUILD.md)
- [Windows 11 Build & Installer Setup](./docs/WINDOWS_SETUP.md)
- [Music Providers & Integrations](./docs/PROVIDERS.md)
- [Licensing & GPL-3.0 Attribution](./docs/LICENSING.md)
- [Roadmap](./docs/ROADMAP.md)
- [Privacy Disclosures](./docs/PRIVACY.md)
- [Third-Party Licenses](./docs/THIRD-PARTY.md)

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

## Contributing

Contributions are welcome under GPL-3.0-or-later! Please read [`AGENTS.md`](./AGENTS.md) and [`.github/CONTRIBUTING.md`](./.github/CONTRIBUTING.md) before opening a pull request, and run:

```bash
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked
```

## License & Attribution

SWARA is licensed under the **GNU General Public License v3.0 or later ([`COPYING`](./COPYING))**.

- **SWARA** — Copyright © 2026 BKiran27 & SWARA Contributors (<https://github.com/BKiran27/SWARA>)
- **Based on Sonora** — Copyright © 2026 Sonora Contributors (<https://github.com/sonorahq/sonora>)
- Bundled fonts (`Inter`, `Vazirmatn`) are licensed under SIL OFL 1.1 (`assets/fonts/LICENSE.txt`); icon sets are licensed under their respective open licenses (`assets/icons/LICENSE`).
