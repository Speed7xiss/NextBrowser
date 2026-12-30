# Building NextBrowser on Windows

NextBrowser uses the official Firefox source tree. This repository contains the product configuration and integration work; it does not vendor the multi-gigabyte Firefox source tree.

## Requirements

- Windows 10 or later, x64.
- MozillaBuild (use its shell, not ordinary PowerShell).
- Visual Studio 2022 with the C++ desktop workload and a supported Windows SDK.
- At least 8 GB RAM recommended and at least 40 GB free disk space; more headroom is strongly recommended for a full build.
- Current Git/Python tools supplied by MozillaBuild.

Official Mozilla guide: https://firefox-source-docs.mozilla.org/setup/windows_build.html

## 1. Install and open MozillaBuild

Install MozillaBuild using Mozilla's official instructions. Then launch:

```text
C:\mozilla-build\start-shell.bat
```

Keep the source path short and avoid spaces. Mozilla's current Windows guide recommends the MozillaBuild shell because it supplies the Unix-like tools required by the build system.

## 2. Bootstrap Firefox

From the MozillaBuild shell, at the NextBrowser repository root:

```bash
./scripts/bootstrap-firefox.sh
```

The script downloads Mozilla's official bootstrap entry point and starts its interactive setup. Choose the Firefox desktop application and use `C:/mozilla-source/firefox` as the source directory when prompted. Review the prompts and install the dependencies requested by Mozilla.

This process downloads a large source tree and build dependencies. It can take a long time and substantial disk space.

## 3. Build NextBrowser's Gecko checkout

Still from the MozillaBuild shell and the NextBrowser repository root:

```bash
./scripts/build-firefox.sh
```

The build script copies `bootstrap/mozconfig` into the Firefox source root and runs Mozilla's `./mach build`. It does not claim success until that command exits successfully.

To use a different source directory:

```bash
NEXTBROWSER_GECKO_DIR=/c/path/to/firefox ./scripts/build-firefox.sh
```

## 4. Run the local browser

```bash
cd /c/mozilla-source/firefox
./mach run
```

At this stage, a successful build is an upstream Firefox build with the NextBrowser build configuration. It is **not yet a finished branded NextBrowser release**. Native browser-chrome branding and product integrations must be implemented and tested in the Gecko source before claiming a usable NextBrowser product.

## Build constraints

- Do not use the archived `mozilla/gecko-dev` GitHub mirror as the project source. The current official GitHub repository is `mozilla-firefox/firefox`; Mozilla's bootstrap flow remains the supported setup path.
- Do not run the build from ordinary PowerShell. Mozilla documents MozillaBuild as the supported Windows environment; invoking Mach from other shells is experimental.
- Do not disable Fission, the content sandbox, certificate validation, or other browser security controls to make builds or runtime benchmarks look better.
- Record the upstream revision, mozconfig, toolchain, build output, and test results for every release candidate.
