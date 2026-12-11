<div align="center">

<img src=".github/readme-icon.svg" alt="SWARA Logo" width="120" height="120" />

# SWARA

### Every Sound. One Universe.

**A fast, native, GPU-accelerated desktop music workstation crafted in Rust & GPUI.**

[![Website](https://img.shields.io/badge/Website-bkiran27.github.io%2FSWARA-A78BFA?style=for-the-badge)](https://bkiran27.github.io/SWARA/)
[![Download](https://img.shields.io/badge/Download-v0.53.0--beta.1-36DCC0?style=for-the-badge)](https://bkiran27.github.io/SWARA/downloads/)
[![CI](https://img.shields.io/github/actions/workflow/status/BKiran27/SWARA/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/BKiran27/SWARA/actions/workflows/ci.yml)
[![Pages](https://img.shields.io/github/actions/workflow/status/BKiran27/SWARA/pages.yml?branch=main&style=for-the-badge&label=Pages)](https://github.com/BKiran27/SWARA/actions/workflows/pages.yml)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/License-GPLv3%2B-191F2A?style=for-the-badge)](./COPYING)

<p>
  <a href="https://bkiran27.github.io/SWARA/downloads/"><strong>Download Portal</strong></a> ·
  <a href="https://bkiran27.github.io/SWARA/features/">Features</a> ·
  <a href="https://bkiran27.github.io/SWARA/screenshots/">Screenshots</a> ·
  <a href="https://bkiran27.github.io/SWARA/docs/">Docs</a> ·
  <a href="https://bkiran27.github.io/SWARA/faq/">FAQ</a>
</p>

</div>

---

## Why SWARA?

Most modern desktop music apps wrap heavy web browsers inside Electron. **SWARA** is engineered natively in **Rust** with **GPUI** GPU-accelerated rendering, delivering sub-second startup, crisp 120 FPS animations, precision audio DSP, and unified access to all your music sources inside one cohesive dark workstation:

- **Obsidian Design System:** Deep `#090B10` canvas, `#11151D` chrome, `#191F2A` elevated surfaces, `#A78BFA` violet primary accent, and `#36DCC0` teal highlights with adaptive album-art backdrops.
- **Zero Electron Overhead:** Native DirectX / Vulkan / Metal graphics and WASAPI / CoreAudio / PipeWire audio paths.
- **Privacy First:** Local SQLite state, encrypted playback cache keys (`vault.key` / OS keychain), and zero background startup telemetry.

---

## Download SWARA

Get the latest builds effortlessly from the **[SWARA Download Portal](https://bkiran27.github.io/SWARA/downloads/)** or directly from **[GitHub Releases (`v0.53.0-beta.1`)](https://github.com/BKiran27/SWARA/releases/tag/v0.53.0-beta.1)**:

| Platform | Package | Direct Download |
| --- | --- | --- |
| **Windows 11 / 10 (x64)** | Standard Installer | [`SWARA-Setup.exe`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/SWARA-Setup.exe) |
| **Windows 11 / 10 (x64)** | Portable Executable | [`swara-v0.53.0-beta.1-x86_64-pc-windows-msvc.exe`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/swara-v0.53.0-beta.1-x86_64-pc-windows-msvc.exe) |
| **Windows (ARM64)** | ARM64 Installer | [`SWARA-Setup-arm64.exe`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/SWARA-Setup-arm64.exe) |
| **macOS 11+ (Universal)** | Disk Image | [`swara-v0.53.0-beta.1-macos.dmg`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/swara-v0.53.0-beta.1-macos.dmg) |
| **Linux (`x86_64`)** | AppImage / Flatpak | [`swara-v0.53.0-beta.1-x86_64.AppImage`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/swara-v0.53.0-beta.1-x86_64.AppImage) · [`x86_64.flatpak`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/swara-v0.53.0-beta.1-x86_64.flatpak) |
| **All Releases** | Checksums (`SHA256SUMS`) | [`SHA256SUMS`](https://github.com/BKiran27/SWARA/releases/download/v0.53.0-beta.1/SHA256SUMS) |

> [!TIP]
> Verify Windows installers locally in PowerShell before installing:
> ```powershell
> Get-FileHash .\SWARA-Setup.exe -Algorithm SHA256
> ```

---

## Six Signature Experiences

| Experience | What It Delivers |
| --- | --- |
| **SWARA Discover** | Personalized Home shelves, New Releases from followed artists, curated Radio mixes, and fast cross-provider search. |
| **SWARA Pulse** | Immersive fullscreen Now Playing mode powered by GPU lattice/wave shaders, real-time FFT spectrum visualizer, and dynamic cover tinting. |
| **SWARA Flow** | Smart playlists, queue radio autoplay, gapless track transitions, shuffle/repeat modes, and drag-and-drop queue editing. |
| **SWARA Studio** | 10-band parametric equalizer, AutoEQ headphone profile imports, preamp clip protection, per-device EQ rules, resampling, and direct/bit-perfect output. |
| **SWARA Connect** | Shared listening queues (`SWARA Sessions`), live Discord Rich Presence, Spotify Connect, Jellyfin remote, Google Cast, and Last.fm / ListenBrainz / Libre.fm / Maloja scrobbling. |
| **SWARA Library** | Fast local folder indexing, artist/album/track views, embedded tag editor (`lofty`), and M3U/M3U8 playlist import & export. |

---

## Supported Music Sources & Lyrics

| Category | Supported Integrations | Authentication & Requirements |
| --- | --- | --- |
| **Streaming Services** | **Spotify**, **Apple Music**, **YouTube Music**, **TIDAL**, **Deezer**, **SoundCloud** | Official sign-in flows; valid user subscription / Widevine CDM where required by the provider |
| **Self-Hosted Servers** | **Jellyfin**, **Plex**, **Subsonic / Navidrome / Gonic** | Server URL + account login or API token |
| **Local Library** | **MP3**, **FLAC**, **M4A/AAC**, **OGG**, **Opus**, **WAV**, **AIFF**, **WebM**, **MKA**, **WavPack**, **APE** | Local filesystem scanning, tags, M3U playlists |
| **Synchronized Lyrics** | **LRC**, **TTML**, **Word-Level Karaoke**, **Romanization**, **Background Vocals** | Multi-source lyrics priority & local embedded lyrics |

---

## Building from Source

### Windows 11 / 10 (Primary Target)

1. Install **Visual Studio 2022 Build Tools** with the **Desktop development with C++** workload (MSVC `link.exe`/`cl.exe` + Windows 11 SDK).
2. Install **Rust** (`winget install Rustlang.Rustup`). Cargo automatically uses toolchain `1.100.0` from [`rust-toolchain.toml`](./rust-toolchain.toml).
3. Inside **Developer PowerShell for VS 2022**:

```powershell
git clone https://github.com/BKiran27/SWARA.git
cd SWARA
cargo test --workspace --locked
cargo build --release --locked --package swara
```

For Windows Inno Setup packaging (`SWARA-Setup.exe`), see **[docs/WINDOWS_SETUP.md](./docs/WINDOWS_SETUP.md)**.  
For Ubuntu, Arch AUR, Nix Flake, Flatpak, and macOS build instructions, see **[docs/BUILD.md](./docs/BUILD.md)**.

---

## Configuration & Troubleshooting

- **Settings File:** `%APPDATA%\swara\settings.toml` (Windows) · `~/.config/swara/settings.toml` (Linux) · `~/Library/Application Support/swara/settings.toml` (macOS)
- **Diagnostic Logs:** `%LOCALAPPDATA%\swara\swara.log` (Windows) · `~/.local/state/swara/swara.log` (Linux) · `~/Library/Caches/swara/swara.log` (macOS). Launch with `SWARA_LOG=debug` for detailed traces.
- **URL Handling:** Handles `swara://`, `spotify:`, `deezer:`, and `tidal:` deep links.
- **CLI Automation:** Control playback, inspect queue JSON, or generate `bash`/`zsh`/`fish` completions directly from the `swara` binary. See **[crates/cli/README.md](./crates/cli/README.md)**.
- **GPU Blur Toggle:** Set `SWARA_BLUR=0` if backdrop blur needs to be disabled on older GPU drivers.

---

## Localization

SWARA supports **21 languages** via Fluent localization (`assets/i18n/*`):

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

---

## Documentation & Governance

- **Maintainer:** Basavakiran ([`BKiran27`](https://github.com/BKiran27))
- **Guides:** [Architecture](./docs/ARCHITECTURE.md) · [Windows Setup](./docs/WINDOWS_SETUP.md) · [Cross-Platform Build](./docs/BUILD.md) · [Providers](./docs/PROVIDERS.md) · [Roadmap](./docs/ROADMAP.md) · [Privacy Policy](./docs/PRIVACY.md)
- **Project Policies:** [Contributing](./CONTRIBUTING.md) · [Security Policy](./SECURITY.md)

## License & Legal Notices

SWARA is free and open-source software licensed under the **GNU General Public License v3.0 or later ([`COPYING`](./COPYING))**.

- **Copyright © 2026 Basavakiran (`BKiran27`)** — <https://github.com/BKiran27/SWARA>
- Required license texts, third-party crate/font/icon disclosures, and legal notices are preserved in [`NOTICE`](./NOTICE), [`docs/LICENSING.md`](./docs/LICENSING.md), and [`docs/THIRD-PARTY.md`](./docs/THIRD-PARTY.md).
