# Performance and memory strategy

NextBrowser uses upstream Gecko and does not embed a second browser engine.

## Runtime strategy

- Keep Gecko site isolation (Fission) and content sandboxing enabled.
- Allow Gecko to unload background tabs when the operating system reports memory pressure.
- Avoid unnecessary background work and oversized memory caches.
- Keep upstream process allocation unless measurements demonstrate a safe improvement.
- Never disable security checks, process isolation, certificate validation or sandboxing to reduce RAM.
- Do not promise a fixed RAM figure: pages, extensions, video, WebAssembly and the operating system affect usage.

## Build strategy

The mozconfig selects a release build with compiler optimizations and LTO. The first build is resource-intensive; this is a build-time cost, not the browser's idle runtime footprint.

On Windows, run ` .\scripts\build-firefox.ps1 ` from PowerShell (remove the surrounding spaces inside the command). The script clones Mozilla Gecko into a sibling `gecko-dev` directory, runs Mozilla bootstrap, copies the NextBrowser mozconfig and builds with `mach`.

Requirements include Git, Python 3, Visual Studio 2022 C++ build tools, Windows SDK and dependencies requested by Mozilla bootstrap. Do not run multiple builds concurrently on a low-memory machine.

## Measurement gates

Before claiming that NextBrowser is lightweight, record clean startup memory, memory with 1/5/10 representative tabs, video playback, a WebAssembly workload, idle CPU and memory after background tabs can unload. Compare against the same Gecko revision and equivalent settings in Firefox. Record OS version, RAM, page set, build flags and measurement method.
