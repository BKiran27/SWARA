# SWARA Architecture

**SWARA** (*Every Sound. One Universe.*) is a native cross-platform desktop music client written in Rust on top of GPUI, forked from [sonorahq/sonora](https://github.com/sonorahq/sonora).

## Workspace Structure

The Cargo workspace under `crates/` separates audio decoding, provider adapters, application state, UI primitives, and GPUI views:

### Application & CLI
- `crates/sonora` (`package = "swara"`): Binary entrypoint, platform window/titlebar/taskbar hooks, tray icon (`ksni` / `tray-icon`), single-instance IPC socket (`swara.sock`), embedded fonts/icons, and CLI dispatch.
- `crates/cli`: Command-line parser (`clap`), shell completions generator (`bash`, `zsh`, `fish`), and IPC wire protocol for controlling a running SWARA instance.

### UI & Views
- `crates/ui`: Design-system primitives, SWARA Obsidian-Violet-Teal default dark theme (`#090B10` / `#11151D` / `#191F2A`, accents `#A78BFA` & `#36DCC0`), typography metrics, spacing scale (`Room`), Backdrop/Veil blur, Lattice/Waves WGSL shaders, and accessible UI widgets.
- `crates/views`: Screen router and GPUI views (Home, Explore, Search, Library, Albums, Artists, Playlists, Track tables, Lyrics overlay, Equalizer drawer, Queue panel, Settings, Login, and Modals).
- `crates/i18n`: Fluent (`.ftl`) localization loader covering 21 languages (`assets/i18n/*`).
- `crates/icons`: Multi-pack SVG icon registry (`lucide`, `iconoir`, `remix`, `solar`, plus provider/brand glyphs in `assets/icons/common`).

### State & Persistence
- `crates/state`: Reactive GPUI entities driving `Sonora` global state (`Session`, `Playback`, `Queue`, `Library`, `Search`, `Lyrics`, `Equalizer`, `Devices`, `Downloads`, `Updates`, `Discord`, `Listening` / SWARA Sessions, `Scrobbling`, `AppSettings`, `Links`, `Autostart`).
- `crates/storage`: SQLite persistence (`state.sqlite` in local data directory, `cache.sqlite` in cache directory) for library caches, playback history, download metadata, and offline track storage.

### Music Core, Providers & Audio Pipeline
- `crates/music`: Shared domain model (`Track`, `Album`, `Artist`, `Playlist`, `MediaKind`, capability traits, vault encryption, TLS client).
- Provider adapters:
  - `crates/spotify` & `crates/soloist`: Spotify Web API / librespot & Spotify Connect support
  - `crates/apple`: Apple Music API & Widevine integration
  - `crates/youtube` & `crates/ytmusic`: YouTube Music browsing, PO Token minting, Google Cast
  - `crates/tidal`: TIDAL integration
  - `crates/deezer`: Deezer integration
  - `crates/soundcloud`: SoundCloud integration
  - `crates/jellyfin`, `crates/plex`, `crates/subsonic`: Self-hosted media server adapters
  - `crates/local`: Local filesystem scanner, tag reader/editor (`lofty`), M3U playlists
- Audio & lyrics pipeline:
  - `crates/engine`: Playback orchestrator (gapless buffering, stream decoding, hardware/exclusive output routing, track caching).
  - `crates/sound`: Cross-platform audio output (`cpal`/`rodio`), sample-rate conversion, 10-band parametric EQ & AutoEQ profiles, FFT spectrum analyzer for the real-time visualizer.
  - `crates/lyrics` & `crates/lyric_sources`: Synchronized LRC/TTML parser, word-level karaoke timing, romanization, background vocals, and multi-source lyrics fetching.
  - `crates/scrobble`: Last.fm, ListenBrainz, Libre.fm, and Maloja scrobbling.
  - `crates/artwork`: Blurred/tinted artwork processing and color extraction.
  - `crates/webview`: System WebView host for interactive OAuth/PO-token flows.

## Key Engineering Rules
1. All UI text goes through Fluent (`i18n::t!`).
2. Views pull surface, border, and accent tokens exclusively from `cx.theme()` (`crates/ui/src/theme.rs`).
3. Background I/O runs on the `state::Io` Tokio runtime (`swara-io`), never blocking the GPUI UI thread.
4. Interactive elements expose stable accessibility IDs and ARIA/UI-Automation roles.
