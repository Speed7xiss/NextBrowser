# Proposed secure defaults

Status: proposal only. These are not active browser settings until implemented in the Firefox source tree and validated in a build.

| Control | Proposed default | Notes |
|---|---|---|
| HTTPS-only / HTTPS-first | Enabled | Preserve clear exceptions for legacy sites |
| Enhanced Tracking Protection | Strict or equivalent tested profile | Measure breakage; offer per-site exceptions |
| Total Cookie Protection / state partitioning | Enabled where supported | Verify upstream default and compatibility |
| Third-party cookies | Block/partition according to upstream privacy model | Avoid redundant custom cookie code |
| Camera/microphone/location | Ask per origin | Deny by default until permission |
| Notifications | Ask only after explicit user gesture | Prevent unsolicited prompts |
| Pop-ups/autoplay | Block by default | Per-site exceptions |
| Telemetry specific to NextBrowser | Off | No hidden analytics |
| Browser updates | Automatic security updates | Never delay critical fixes for branding |
| Extensions | Firefox WebExtensions with permission review | Avoid unreviewed bundled extensions |
| Certificate errors | Strict failure | No click-through bypass by default |

Each default requires a compatibility test, documented rationale, and an escape hatch where appropriate. Do not change upstream sandbox or process isolation settings to improve performance.
