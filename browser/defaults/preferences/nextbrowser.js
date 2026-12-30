// NextBrowser runtime defaults. Keep security boundaries enabled.
pref("browser.tabs.unloadOnLowMemory", true);
pref("browser.sessionstore.interval", 60000);
pref("browser.cache.memory.enable", true);
pref("browser.cache.memory.capacity", 65536);

// Preserve site isolation; do not reduce process count by weakening security.
pref("fission.autostart", true);

// Block autoplay by default; sites can still be used with user interaction.
pref("media.autoplay.default", 5);
