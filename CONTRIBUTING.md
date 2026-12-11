# Contributing to SWARA

**Project Owner & Maintainer:** Basavakiran (`BKiran27`)  
**Repository:** <https://github.com/BKiran27/SWARA>

Thank you for helping improve **SWARA** (*Every Sound. One Universe.*) — a native Rust and GPUI desktop music workstation.

## Development Workflow

1. Fork or branch from `main` in <https://github.com/BKiran27/SWARA>.
2. Read [`AGENTS.md`](./AGENTS.md) for workspace layout rules, design token rules (`cx.theme()`), Fluent localization guidelines (`assets/i18n/*`), and accessibility requirements.
3. Run all checks before opening a pull request:
   ```bash
   cargo fmt --all -- --check
   cargo clippy --workspace --all-targets --locked -- -D warnings
   cargo test --workspace --locked
   python scripts/i18n-coverage.py
   ```
4. For Windows 11 native compilation and Inno Setup installer steps, see [`docs/WINDOWS_SETUP.md`](./docs/WINDOWS_SETUP.md).

## Guidelines

- Keep all user-visible strings inside Fluent `.ftl` bundles (`assets/i18n/en-US/`).
- Never hardcode secrets, tokens, or developer-specific absolute paths.
- Never implement circumvention of provider DRM or paid-tier checks.
- Every pull request and contribution is licensed under **GPL-3.0-or-later** ([`COPYING`](./COPYING)). See [`NOTICE`](./NOTICE) and [`docs/LICENSING.md`](./docs/LICENSING.md) for attribution details.
