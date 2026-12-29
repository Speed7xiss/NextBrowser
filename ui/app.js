(() => {
  "use strict";
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement, panel = $("#settingsPanel"), scrim = $("#scrim"), menu = $("#menuPopover");
  const motionInputs = $$('input[name="motion"]'), presets = $$(".preset");
  const defaults = {motion:"reduced",preset:"balanced",unloadTabs:true,backgroundWork:false,saveMotion:true};
  let settings = {...defaults};
  try { const saved=JSON.parse(localStorage.getItem("nextbrowser-ui-settings")||"null"); if(saved&&typeof saved==="object") settings={...defaults,...saved}; } catch {}
  const store = (key,value) => { try { localStorage.setItem(key,value); } catch {} };
  function persist(){try{$.call(null,"#saveStatus").textContent="Preferências salvas neste protótipo.";localStorage.setItem("nextbrowser-ui-settings",JSON.stringify(settings));}catch{$("#saveStatus").textContent="Armazenamento local indisponível.";}}
  function applySettings(){root.dataset.motion=settings.motion;motionInputs.forEach(i=>i.checked=i.value===settings.motion);presets.forEach(b=>b.classList.toggle("active",b.dataset.preset===settings.preset));$("#customOptions").hidden=settings.preset!=="custom";$("#unloadTabs").checked=!!settings.unloadTabs;$("#backgroundWork").checked=!!settings.backgroundWork;$("#saveMotion").checked=!!settings.saveMotion;}
  function openSettings(){menu.hidden=true;panel.classList.add("open");panel.setAttribute("aria-hidden","false");scrim.hidden=false;$("#closeSettings").focus();}
  function closeSettings(){panel.classList.remove("open");panel.setAttribute("aria-hidden","true");scrim.hidden=true;$("#settingsShortcut").focus();}
  const descriptions={bookmarks:["Favoritos","Seus endereços salvos aparecem aqui quando a integração nativa estiver pronta."],history:["Histórico","As páginas visitadas serão organizadas aqui, com controles para pesquisar e limpar o histórico."],downloads:["Downloads","Acompanhe arquivos, progresso e ações de download quando o gerenciador nativo estiver integrado."]};
  function setView(view){menu.hidden=true;$$(".rail-button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));const page=$("#pageContent");if(view==="home"){location.hash="";page.innerHTML=document.querySelector(".home-view")?document.querySelector(".home-view").outerHTML:homeMarkup;}else if(view==="settings"){openSettings();return;}else{const [name,desc]=descriptions[view]||descriptions.bookmarks;page.innerHTML='<section class="view-page"><p class="eyebrow">BIBLIOTECA</p><h1>'+name+'</h1><p class="view-description">'+desc+'</p><div class="empty-state"><div class="empty-icon">'+({bookmarks:"☆",history:"◷",downloads:"↓"}[view])+'</div>Nenhum item para mostrar ainda.</div></section>';}}
  const homeMarkup = $(".home-view").outerHTML;
  $("#settingsShortcut").addEventListener("click",openSettings);$("#closeSettings").addEventListener("click",closeSettings);$("#doneSettings").addEventListener("click",closeSettings);scrim.addEventListener("click",closeSettings);
  $("#menuButton").addEventListener("click",()=>{menu.hidden=!menu.hidden;});
  document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==$("#menuButton"))menu.hidden=true;});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(panel.classList.contains("open"))closeSettings();menu.hidden=true;}});
  $$("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
  motionInputs.forEach(i=>i.addEventListener("change",()=>{settings.motion=i.value;persist();applySettings();}));
  presets.forEach(b=>b.addEventListener("click",()=>{settings.preset=b.dataset.preset;if(settings.preset==="balanced")Object.assign(settings,{unloadTabs:true,backgroundWork:false,saveMotion:true});if(settings.preset==="performance")Object.assign(settings,{unloadTabs:true,backgroundWork:true,saveMotion:true});if(settings.preset==="memory")Object.assign(settings,{unloadTabs:true,backgroundWork:false,saveMotion:true});persist();applySettings();}));
  [["unloadTabs","unloadTabs"],["backgroundWork","backgroundWork"],["saveMotion","saveMotion"]].forEach(([id,key])=>$("#"+id).addEventListener("change",e=>{settings[key]=e.target.checked;settings.preset="custom";persist();applySettings();}));
  const welcome=$("#welcome");let welcomed=false;try{welcomed=localStorage.getItem("nextbrowser-welcomed")==="1";}catch{}if(!welcomed)welcome.hidden=false;
  $("#welcomeContinue").addEventListener("click",()=>{store("nextbrowser-welcomed","1");welcome.hidden=true;openSettings();});
  function navigate(value){const v=value.trim();if(!v)return;const target=/^https?:\/\//i.test(v)?v:(/^[\w-]+(\.[\w-]+)+([/:?#].*)?$/.test(v)?"https://"+v:"https://duckduckgo.com/?q="+encodeURIComponent(v));window.open(target,"_blank","noopener,noreferrer");}
  $("#searchForm").addEventListener("submit",e=>{e.preventDefault();navigate($("#address").value);});
  $("#homeSearch").addEventListener("submit",e=>{e.preventDefault();navigate($("#homeAddress").value);});
  $("#newTab").addEventListener("click",()=>{$("#address").value="";$("#address").focus();setView("home");});
  $("#reload").addEventListener("click",()=>{const a=$("#address");if(a.value)navigate(a.value);});
  $("#back").addEventListener("click",()=>history.back());$("#forward").addEventListener("click",()=>history.forward());
  $("#bookmarkCurrent").addEventListener("click",()=>{const value=$("#address").value.trim();if(!value){setView("bookmarks");return;}let list=[];try{list=JSON.parse(localStorage.getItem("nextbrowser-bookmarks")||"[]");}catch{}if(!list.includes(value))list.push(value);store("nextbrowser-bookmarks",JSON.stringify(list));$("#bookmarkCurrent").textContent="★";});
  applySettings();
})();