# Security Policy

**Project Owner & Maintainer:** Basavakiran (`BKiran27`)  
**Repository:** <https://github.com/BKiran27/SWARA>

## Supported Versions

Security fixes and dependency updates target the latest commit on the `main` branch and the most recent tagged SWARA release.

## Reporting a Vulnerability

If you discover a security vulnerability in SWARA (for example: credential handling, URL scheme validation, local IPC socket permissions, SQLite storage, or installer integrity):

1. **Do not** disclose the issue publicly in GitHub Issues or pull requests before maintainers have had a chance to investigate.
2. Open a confidential **Security Advisory** on GitHub via <https://github.com/BKiran27/SWARA/security/advisories/new>.
3. Include:
   - Affected SWARA version or commit SHA and OS (`Windows 11`, `macOS`, `Linux`).
   - Clear reproduction steps or a minimal proof of concept.
   - Potential impact on local credentials, filesystem paths, or playback integrations.

You will receive an acknowledgment as soon as possible, along with status updates while a verified fix is prepared and published with updated release checksums (`SHA256SUMS`).

## Credential & Token Safety

- SWARA never commits API tokens, OAuth client secrets, signing keys, or user session files into the repository.
- Provider tokens, encrypted track keys (`vault.key` / OS keychain), and local settings stay stored on the user's machine.
