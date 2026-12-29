[CmdletBinding()]
param(
    [string]$SourceDirectory = (Join-Path $PSScriptRoot "..\..\gecko-dev"),
    [switch]$SkipBootstrap
)

$ErrorActionPreference = "Stop"
$SourceDirectory = [IO.Path]::GetFullPath($SourceDirectory)
$RepoRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot ".."))
$Mozconfig = Join-Path $RepoRoot "bootstrap\mozconfig"

Write-Host "NextBrowser / Gecko build" -ForegroundColor Cyan
Write-Host "Source: $SourceDirectory"
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git is required. Install Git for Windows." }
if (-not (Get-Command py -ErrorAction SilentlyContinue)) { throw "Python 3 is required. Install Python 3." }

if (-not (Test-Path (Join-Path $SourceDirectory ".git"))) {
    if (Test-Path $SourceDirectory) { throw "Source directory exists but is not a Git checkout: $SourceDirectory" }
    Write-Host "Cloning Mozilla Gecko source. This is a large download..."
    git clone --filter=blob:none --depth 1 https://github.com/mozilla/gecko-dev.git $SourceDirectory
    if ($LASTEXITCODE -ne 0) { throw "Gecko clone failed." }
}

Copy-Item -Force $Mozconfig (Join-Path $SourceDirectory "mozconfig")
Push-Location $SourceDirectory
try {
    if (-not $SkipBootstrap) {
        Write-Host "Running Mozilla's official dependency bootstrap..."
        py .\mach bootstrap --application-choice browser
        if ($LASTEXITCODE -ne 0) { throw "Mozilla bootstrap failed. Review its output and install requested dependencies." }
    }
    Write-Host "Building optimized Gecko. Initial builds require substantial RAM, disk and time."
    py .\mach build
    if ($LASTEXITCODE -ne 0) { throw "Gecko build failed. Resolve the reported issue and run the build again." }
    Write-Host "Build completed. Launch with: py .\mach run"
}
finally { Pop-Location }
