param(
    [string]$Version = "0.0.0",
    [string]$Executable = "target/release/swara.exe",
    [string]$Output = "dist"
)

$ErrorActionPreference = "Stop"
$root = Resolve-Path (Join-Path $PSScriptRoot "../..")
$source = Resolve-Path (Join-Path $root $Executable)
$outputPath = Join-Path $root $Output
New-Item -ItemType Directory -Force $outputPath | Out-Null

$iscc = @(
    (Join-Path ${env:ProgramFiles(x86)} "Inno Setup 6/ISCC.exe")
    (Join-Path $env:LOCALAPPDATA "Programs/Inno Setup 6/ISCC.exe")
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $iscc) {
    throw "Inno Setup 6 is not installed"
}

$env:SWARA_VERSION = $Version.TrimStart("v")
$env:SWARA_EXE = $source.Path
$env:SWARA_DIST = (Resolve-Path $outputPath).Path
if (-not $env:SWARA_ARCH) { $env:SWARA_ARCH = "x64compatible" }
if (-not $env:SWARA_SETUP) { $env:SWARA_SETUP = "SWARA-Setup" }

& $iscc (Join-Path $PSScriptRoot "swara.iss")
if ($LASTEXITCODE -ne 0) {
    throw "Inno Setup failed with exit code $LASTEXITCODE"
}
