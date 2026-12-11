# Building SWARA

SWARA is written in Rust (`edition = 2024`, pinned toolchain in `rust-toolchain.toml`) and builds into a single native binary (`swara` / `swara.exe`) via Cargo.

## Prerequisites

1. **Git** and **Python 3** (used by asset generation and verification scripts).
2. **Rustup** (automatically reads `rust-toolchain.toml` and installs `rustc`, `cargo`, `rustfmt`, `clippy`, `rust-src`).

Platform-specific system dependencies:
- **Windows 11 / 10**: See [docs/WINDOWS_SETUP.md](./WINDOWS_SETUP.md) for Visual Studio C++ Build Tools, Windows SDK, and Inno Setup 6.
- **Ubuntu / Debian**:
  ```bash
  sudo apt-get update
  sudo apt-get install -y --no-install-recommends \
    build-essential pkg-config cmake \
    libasound2-dev libfontconfig1-dev libfreetype-dev \
    libx11-dev libxcb1-dev libxcursor-dev libxi-dev \
    libxkbcommon-dev libxkbcommon-x11-dev libwayland-dev \
    libvulkan-dev libdbus-1-dev
  ```
- **macOS**: Xcode Command Line Tools (`xcode-select --install`), or Nix (`nix build`).

## Common Commands

Run all commands inside the repository root:

```bash
# Format check
cargo fmt --all -- --check

# Clippy lint across workspace
cargo clippy --workspace --all-targets --locked -- -D warnings

# Run tests
cargo test --workspace --locked

# Run debug build
cargo run --locked --package swara

# Build release binary
cargo build --release --locked --package swara
```

## Regenerating Icons & Localization Checks

```bash
# Regenerate platform icons from assets/icon.svg
python scripts/generate-icons.py

# Check Fluent translation key coverage
python scripts/i18n-coverage.py
```
