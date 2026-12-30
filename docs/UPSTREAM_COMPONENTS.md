# Upstream projects and component strategy

NextBrowser uses Firefox/Gecko as its only browser engine in the initial product. Other projects are engineering references or optional integrations, not engines to combine.

## Reference projects

| Project | What to learn from it | Integration decision |
|---|---|---|
| [Firefox](https://github.com/mozilla-firefox/firefox) | Web compatibility, Gecko, SpiderMonkey, networking, media, PDF, extensions, accessibility | Primary source tree and engine |
| [LibreWolf](https://codeberg.org/librewolf) | Hardened preferences, tracking protection defaults, reduced telemetry, update discipline | Study configuration and packaging; independently verify each preference |
| [Mullvad Browser](https://github.com/mullvad/browser) | Anti-fingerprinting strategy and privacy UX | Study threat model and settings; avoid blindly importing Tor-oriented tradeoffs |
| [Tor Browser](https://gitlab.torproject.org/tpo/applications/tor-browser) | Identity separation, fingerprinting resistance, privacy threat modeling | Reference only; do not imply NextBrowser routes traffic over Tor |
| [uBlock Origin](https://github.com/gorhill/uBlock) | Audited content filtering and filter-list handling | Evaluate supported Firefox extension distribution and licensing; do not fork casually |
| [Ladybird](https://github.com/LadybirdBrowser/ladybird) | Multiprocess boundaries, out-of-process decoding/networking, independent security architecture | Architecture study only; its LibWeb engine is not mixed into Gecko |
| [GNOME Web](https://gitlab.gnome.org/GNOME/epiphany) | Permission UX and native desktop integration | UX reference, not an additional rendering engine |

## Rules for reuse

1. Prefer upstream-supported Firefox features and preferences over copied patches.
2. Record repository URL, exact commit/tag, license, modifications, and update owner for every vendored component.
3. Do not copy code until its license and dependency obligations are reviewed.
4. Avoid duplicate ad blockers, TLS stacks, crypto libraries, or network stacks.
5. Security-sensitive patches require tests and review by someone familiar with the affected subsystem.
6. Track upstream advisories and ship updates promptly; a privacy fork that lags security updates is not acceptable.

## Product scope

The initial target is a desktop Gecko browser. The first supported platform should be selected before CI and release engineering are implemented. The product should preserve modern web compatibility: HTML, CSS, JavaScript, WebAssembly, PDF, common audio/video formats, WebRTC, accessibility, and WebExtensions to the extent supported by the chosen Firefox release and operating system.

Feature support must be tested against a published compatibility matrix; do not claim universal support.
