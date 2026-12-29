# Feature and compatibility matrix

This is the intended feature scope, not a claim that the current repository already implements these features.

| Area | Target | Validation |
|---|---|---|
| HTML/CSS/JavaScript | Firefox/Gecko web compatibility | Web Platform Tests and real-site smoke tests |
| WebAssembly | Upstream SpiderMonkey support | Upstream conformance tests |
| Extensions | Firefox WebExtensions | Install/update/permission tests |
| PDF | Built-in Firefox PDF viewer | Open, search, print, download, accessibility |
| Audio/video | Formats supported by Firefox and OS codecs | Playback matrix by OS and codec |
| WebRTC | Supported browser media and calling APIs | Permission, device, and connectivity tests |
| Accessibility | Keyboard navigation, screen readers, zoom | Platform accessibility checks |
| Downloads | Safe prompts, origin display, explicit destination | File handling and reputation tests |
| Privacy | Tracking protection, partitioned storage, permission controls | Automated privacy regression suite |
| Security | Site isolation, sandbox, TLS, update integrity | Security regression and release gates |
| Profiles | Multiple profiles and clear data controls | Isolation and data deletion tests |

## Compatibility policy

Security settings must be balanced against functionality. Do not disable WebGL, WebRTC, JavaScript, DRM, or other web APIs globally without a documented threat model and user-visible choice. Prefer per-site controls and safe defaults.

## Release gate

The release notes must identify supported operating systems, tested Firefox base revision, known compatibility limitations, enabled protections, and any exceptions. Untested features must be labeled experimental or unsupported.
