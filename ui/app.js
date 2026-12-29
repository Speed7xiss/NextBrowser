(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const root = document.documentElement;
  const panel = $("#settingsPanel");
  const scrim = $("#scrim");
  const motionInputs = [...document.querySelectorAll('input[name="motion"]')];
  const presets = [...document.querySelectorAll(".preset")];

  const defaults = {
    motion: "full",
    preset: "balanced",
    unloadTabs: true,
    backgroundWork: true,
    saveMotion: false
  };

  let settings = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem("nextbrowser-ui-settings") || "null");
    if (saved && typeof saved === "object") settings = { ...defaults, ...saved };
  } catch { /* Ignore corrupt local preferences and use safe defaults. */ }

  function persist() {
    try { localStorage.setItem("nextbrowser-ui-settings", JSON.stringify(settings)); }
    catch { $("#saveStatus").textContent = "Não foi possível salvar neste ambiente."; }
  }

  function applySettings() {
    root.dataset.motion = settings.motion;
    motionInputs.forEach(input => { input.checked = input.value === settings.motion; });
    presets.forEach(button => button.classList.toggle("active", button.dataset.preset === settings.preset));
    $("#customOptions").hidden = settings.preset !== "custom";
    $("#unloadTabs").checked = Boolean(settings.unloadTabs);
    $("#backgroundWork").checked = Boolean(settings.backgroundWork);
    $("#saveMotion").checked = Boolean(settings.saveMotion);
  }

  function openSettings() {
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    $("#closeSettings").focus();
  }
  function closeSettings() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    scrim.hidden = true;
    $("#settingsShortcut").focus();
  }

  $("#settingsShortcut").addEventListener("click", openSettings);
  $("#closeSettings").addEventListener("click", closeSettings);
  $("#doneSettings").addEventListener("click", closeSettings);
  scrim.addEventListener("click", closeSettings);
  document.addEventListener("keydown", event => { if (event.key === "Escape" && panel.classList.contains("open")) closeSettings(); });

  motionInputs.forEach(input => input.addEventListener("change", () => {
    settings.motion = input.value;
    persist(); applySettings();
  }));

  presets.forEach(button => button.addEventListener("click", () => {
    const preset = button.dataset.preset;
    settings.preset = preset;
    if (preset === "balanced") Object.assign(settings, { unloadTabs: true, backgroundWork: true, saveMotion: false });
    if (preset === "performance") Object.assign(settings, { unloadTabs: true, backgroundWork: true, saveMotion: true });
    if (preset === "memory") Object.assign(settings, { unloadTabs: true, backgroundWork: true, saveMotion: true });
    persist(); applySettings();
  }));

  [["unloadTabs","unloadTabs"],["backgroundWork","backgroundWork"],["saveMotion","saveMotion"]].forEach(([id,key]) => {
    $("#" + id).addEventListener("change", event => {
      settings[key] = event.target.checked;
      settings.preset = "custom";
      persist(); applySettings();
    });
  });

  document.querySelectorAll("[data-action]").forEach(button => button.addEventListener("click", openSettings));

  const welcome = $("#welcome");
  const hasWelcomed = localStorage.getItem("nextbrowser-welcomed");
  if (!hasWelcomed) welcome.hidden = false;
  $("#welcomeContinue").addEventListener("click", () => {
    localStorage.setItem("nextbrowser-welcomed", "1");
    welcome.hidden = true;
    openSettings();
  });

  $("#searchForm").addEventListener("submit", event => {
    event.preventDefault();
    const value = $("#address").value.trim();
    if (!value) return;
    const target = /^https?:\/\//i.test(value) ? value : (/^[\w-]+(\.[\w-]+)+([/:?#].*)?$/.test(value) ? "https://" + value : "https://duckduckgo.com/?q=" + encodeURIComponent(value));
    // This static UI prototype cannot navigate inside Gecko. Open only normal web URLs.
    window.open(target, "_blank", "noopener,noreferrer");
  });

  applySettings();
})();