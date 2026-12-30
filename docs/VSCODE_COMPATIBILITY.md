# VS Code compatibility and extension host

## Decision

The NextBrowser Dev workspace will target the **VS Code extension API** rather than treating Monaco as the complete development environment. Monaco remains the editor surface; it is not the extension runtime.

The intended foundation is the open-source **Code-OSS** workbench and extension-host architecture, adapted to NextBrowser's Gecko browser chrome. This is an architectural target, not an implemented or validated integration.

## Components

1. **Workbench UI** — editor groups, command palette, activity bar, explorer, settings, extension view, output and problems panels. Reuse upstream Code-OSS UI/workbench components where licensing and integration permit; avoid recreating VS Code branding.
2. **Editor engine** — Monaco/VS Code editor services, pinned to a reviewed upstream revision and bundled locally.
3. **Extension host** — a separate, non-privileged process/runtime. Extensions must not run with Gecko browser-chrome privileges or direct access to browser profile secrets.
4. **VS Code API compatibility layer** — implement and version the supported `vscode` API surface. Expose APIs through a controlled RPC boundary between workbench and extension host.
5. **Language services** — support LSP through reviewed adapters; language servers execute as separate child processes with explicit workspace scope.
6. **Extension registry** — default to Open VSX or another registry whose terms allow this distribution. Do not assume Microsoft's Visual Studio Marketplace can be used by a third-party product; verify its current terms and branding requirements before enabling it.
7. **Workspace provider** — map VS Code workspace/file APIs to NextBrowser's permissioned local file service. File access must be scoped to folders explicitly opened by the user.

## Compatibility policy

- Publish a compatibility manifest documenting the VS Code API version and supported API namespaces.
- Validate each extension's declared `engines.vscode` range against the implemented API level; reject or clearly mark incompatible extensions.
- Treat native modules, shell access, arbitrary process spawning, proposed APIs and extension-specific binary dependencies as unsupported until individually reviewed.
- Do not promise that every VS Code extension works. Compatibility depends on API coverage, platform binaries, registry terms and runtime capabilities.
- Extension installation must show publisher, version, requested capabilities and source. Updates must be verified and rollback-capable.
- Extensions must not silently gain access to browser cookies, saved passwords, browsing history, camera, microphone or unrelated files.

## Process and permission model

- Run the extension host outside the privileged Gecko parent/browser process.
- Use a narrow RPC interface with schema validation, message size limits and cancellation.
- Apply OS-level process restrictions where available; do not treat a JavaScript worker as a complete security boundary.
- Require explicit user approval for workspace file writes, terminal execution, network access beyond ordinary extension needs, and device permissions.
- Terminal commands are never run automatically. Display the command and working directory before first execution or when permissions change.
- Keep browser data and extension data in separate storage namespaces.
- Audit extension host crashes, timeouts and runaway resource use; provide disable/restart controls.

## Licensing and trademarks

Code-OSS is open source under the MIT license, but its upstream dependencies and bundled assets have their own licenses. Maintain a third-party notices inventory and preserve required notices. Do not use Microsoft Visual Studio Code branding, logos or marketplace services in ways that imply affiliation or violate their terms. The product remains NextBrowser.

## Implementation gates

1. Pin a specific Code-OSS revision and inventory its dependencies, licenses, build requirements and extension-host platform support.
2. Build a minimal workbench/extension-host proof of concept outside the privileged Gecko process.
3. Implement a small, explicit VS Code API compatibility surface and run upstream API/extension-host tests.
4. Connect workspace file operations through the permissioned Gecko bridge.
5. Integrate the workbench as an internal NextBrowser Dev page.
6. Add a registry only after terms, signing/verification, update and takedown procedures are reviewed.
7. Expand API coverage incrementally, publishing a compatibility matrix.

## Current status

**Not implemented.** The current `dev/` prototype loads Monaco from a CDN and has no VS Code extension host, no `vscode` API runtime, no extension marketplace, no LSP or debugger. This document records the target architecture only.
