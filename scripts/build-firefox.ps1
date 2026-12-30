# This legacy PowerShell entry point is intentionally disabled.
# Mozilla's supported Windows build flow uses the MozillaBuild shell.
Write-Error @"
This PowerShell build script is deprecated and no longer clones gecko-dev.
Open C:\mozilla-build\start-shell.bat, change to the NextBrowser repository,
then run:
  ./scripts/bootstrap-firefox.sh
  ./scripts/build-firefox.sh
See docs/BUILDING.md for the supported workflow.
"@
exit 2
