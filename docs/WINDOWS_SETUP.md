# Windows 11 Build & Packaging Setup

SWARA targets `x86_64-pc-windows-msvc` (and `aarch64-pc-windows-msvc`) using native DirectX/Vulkan rendering through GPUI and WASAPI audio output.

## Required Toolchain

1. **Visual Studio 2022 Build Tools** (or Visual Studio Community):
   Install the **Desktop development with C++** workload, including:
   - MSVC v143+ x64/x86 build tools (`link.exe`, `cl.exe`)
   - Windows 11 SDK (`10.0.22621.0` or newer)
   - CMake tools for Windows (optional, used by native dependencies)
2. **Rust Toolchain (`rustup`)**:
   ```powershell
   winget install Rustlang.Rustup
   ```
   Running any `cargo` command inside the SWARA repository automatically installs the exact pinned toolchain specified in `rust-toolchain.toml` (`1.100.0`).
3. **Inno Setup 6** (only needed to build the Windows installer `.exe`):
   ```powershell
   winget install JRSoftware.InnoSetup
   ```

## Building on Windows

Run inside **Developer PowerShell for VS 2022** (or any terminal with `link.exe` and `cl.exe` on `PATH`):

```powershell
# Verify formatting, lints, and tests
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked

# Build release executable (target\release\swara.exe)
cargo build --release --locked --package swara

# Optional: build Inno Setup installer (outputs dist\SWARA-Setup.exe)
.\packaging\windows\build-installer.ps1 -Version "0.53.0"
```

## Runtime Data Locations on Windows

- **Configuration**: `%APPDATA%\swara\settings.toml`
- **Database & Vault Key**: `%LOCALAPPDATA%\swara\state.sqlite` and `%LOCALAPPDATA%\swara\vault.key`
- **Logs & Caches**: `%LOCALAPPDATA%\swara\swara.log`, `%LOCALAPPDATA%\swara\cache.sqlite`
- **Windows Registry Uninstall Key**: `HKCU/HKLM\Software\Microsoft\Windows\CurrentVersion\Uninstall\{5157781F-DDFF-427D-BB02-E234D09F2A98}_is1`
