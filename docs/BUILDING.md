# Building NextBrowser on Windows

NextBrowser is based on Mozilla Gecko. This repository contains NextBrowser configuration and build automation; Mozilla's full source is fetched separately.

## Prerequisites

- 64-bit Windows.
- Git for Windows.
- Python 3.
- Visual Studio 2022 with the C++ desktop workload and a supported Windows SDK.
- Additional packages requested by Mozilla bootstrap.

## Build

From the repository root in PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\build-firefox.ps1
```

The first run clones Gecko and invokes Mozilla bootstrap. Follow its interactive instructions. The build can use significant CPU, RAM, disk and time. On a low-memory machine, close other heavy applications and avoid parallel builds.

After dependencies are installed, bootstrap can be skipped:

```powershell
.\scripts\build-firefox.ps1 -SkipBootstrap
```

To launch the local build, enter the Gecko source directory and run `py .\mach run`.

This produces a local Gecko browser build; it is not yet a branded NextBrowser installer. Packaging, application branding, signed updates and release testing remain separate work.
