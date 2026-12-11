# Music Providers & Integrations

SWARA preserves the complete provider adapter architecture from upstream Sonora, uniting cloud streaming services, self-hosted media servers, local libraries, lyrics sources, and scrobblers inside a single native interface.

## Supported Music Sources

| Provider | Crate | Authentication & Notes |
| --- | --- | --- |
| **Spotify** | `crates/spotify`, `crates/soloist` | Official OAuth + Spotify Connect; requires an active Spotify Premium account where upstream Spotify playback protocols mandate it. |
| **Apple Music** | `crates/apple` | Official Apple Music web session & MusicKit token flow; protected streams require user-consented Widevine CDM download (or browser-installed CDM). |
| **YouTube Music** | `crates/youtube`, `crates/ytmusic` | Official WebView/OAuth session, automated PO Token minting, and Google Cast support. |
| **TIDAL** | `crates/tidal` | Official OAuth device flow; requires active TIDAL subscription for full playback. |
| **Deezer** | `crates/deezer` | Official account authentication. |
| **SoundCloud** | `crates/soundcloud` | Public/authenticated SoundCloud streams (Go+/label tracks use Widevine CDM when permitted). |
| **Jellyfin** | `crates/jellyfin` | Self-hosted Jellyfin server URL + user credentials / Quick Connect + remote control target. |
| **Plex** | `crates/plex` | Plex account OAuth / PIN pairing + server/library selection. |
| **Subsonic / Navidrome / Gonic** | `crates/subsonic` | Standard Subsonic & OpenSubsonic REST API (`u`/`t`/`s` token authentication). |
| **Local Music Library** | `crates/local` | Local directories, MP3, FLAC, M4A/AAC, OGG, Opus, WAV, AIFF, WebM, MKA, WavPack, APE, plus M3U/M3U8 playlists and embedded tag editor (`lofty`). |

## Integrations & Collaboration

- **SWARA Sessions**: Real-time collaborative listening queues (`SWARA_SESSION_SERVER` env var overrides the default session endpoint).
- **Scrobbling** (`crates/scrobble`): Last.fm, ListenBrainz, Libre.fm, and Maloja.
- **Discord Rich Presence** (`crates/state/src/discord`): Live track display, album cover artwork, elapsed/remaining timestamps, and listen links.
- **System Controls**: Windows Taskbar ThumbBar & SMTC, macOS Now Playing & Dock, Linux MPRIS2 (`org.mpris.MediaPlayer2.swara`).

> **DRM & Account Compliance:** SWARA does not bypass DRM, account restrictions, or subscription requirements. Providers require valid user credentials and eligible subscriptions according to each service's terms.
