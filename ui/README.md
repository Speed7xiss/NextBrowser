# NextBrowser UI prototype

This folder contains a standalone, dependency-free HTML/CSS/JavaScript prototype for the browser home screen and first-run customization experience.

## Included
- Minimal dark home screen and search field.
- One-time welcome animation, remembered in local storage.
- Settings drawer with full, reduced and disabled motion modes.
- Balanced, performance, memory-saving and custom optimization profiles.
- Responsive layout and reduced-motion accessibility support.

## Important integration boundary
This is a runnable UI prototype, not yet the privileged Firefox browser chrome. Its settings are stored in the prototype's local storage and do not change Gecko's process scheduler, tab unloading, cache, sandbox or other native browser internals. The search field opens a URL in a new browser tab and is only a demonstration.

The next integration step is to port the visual components into Gecko's browser chrome, connect preferences to supported Firefox prefs, and test the first-run state using Firefox profile preferences. Never disable Fission, sandboxing or certificate validation for a performance preset.
