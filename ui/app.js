(() => {
  "use strict";
  const $ = (selector, scope=document) => scope.querySelector(selector);
  const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];
  const root=document.documentElement, panel=$("#settingsPanel"), scrim=$("#scrim"), menu=$("#menuPopover");
  const STORAGE={settings:"nextbrowser-ui-settings",welcome:"nextbrowser-welcomed",bookmarks:"nextbrowser-bookmarks",history:"nextbrowser-history"};
  const defaults={motion:"reduced",preset:"balanced",unloadTabs:true,backgroundWork:false,saveMotion:true};
  const motionInputs=$$('input[name="motion"]'),presets=$$(".preset");
  const safeRead=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return value??fallback;}catch{return fallback;}};
  const safeWrite=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}};
  const readList=key=>{const value=safeRead(key,[]);return Array.isArray(value)?value:[];};
  let settings={...defaults,...safeRead(STORAGE.settings,{})};
  let currentView="home";
  const homeMarkup=$(".home-view").outerHTML;
  const descriptions={
    bookmarks:{title:"Favoritos",description:"Endereços que você salvou para acessar novamente.",icon:"☆"},
    history:{title:"Histórico",description:"Pesquisas e endereços registrados por este protótipo.",icon:"◷"},
    downloads:{title:"Downloads",description:"O gerenciador nativo de downloads será conectado ao Gecko.",icon:"↓"}
  };
  function persistSettings(){
    const saved=safeWrite(STORAGE.settings,settings);
    $("#saveStatus").textContent=saved?"Preferências salvas neste protótipo.":"Armazenamento local indisponível.";
  }
  function applySettings(){
    root.dataset.motion=settings.motion;
    motionInputs.forEach(input=>input.checked=input.value===settings.motion);
    presets.forEach(button=>button.classList.toggle("active",button.dataset.preset===settings.preset));
    $("#customOptions").hidden=settings.preset!=="custom";
    $("#unloadTabs").checked=!!settings.unloadTabs;
    $("#backgroundWork").checked=!!settings.backgroundWork;
    $("#saveMotion").checked=!!settings.saveMotion;
  }
  function openSettings(){
    menu.hidden=true;panel.classList.add("open");panel.setAttribute("aria-hidden","false");scrim.hidden=false;$("#closeSettings").focus();
  }
  function closeSettings(){
    panel.classList.remove("open");panel.setAttribute("aria-hidden","true");scrim.hidden=true;$("#settingsShortcut").focus();
  }
  function normalizeAddress(value){
    const input=value.trim();if(!input)return null;
    if(/^https?:\/\//i.test(input))return input;
    if(/^[\w-]+(\.[\w-]+)+([/:?#].*)?$/.test(input))return "https://"+input;
    return "https://duckduckgo.com/?q="+encodeURIComponent(input);
  }
  function rememberVisit(url){
    const history=readList(STORAGE.history);
    history.unshift({url,visitedAt:Date.now()});
    safeWrite(STORAGE.history,history.slice(0,300));
  }
  function navigate(value){
    const target=normalizeAddress(value);if(!target)return;
    rememberVisit(target);
    window.open(target,"_blank","noopener,noreferrer");
  }
  function makeButton(label,className,onClick){
    const button=document.createElement("button");button.type="button";button.className=className;button.textContent=label;button.addEventListener("click",onClick);return button;
  }
  function renderLibrary(view){
    const config=descriptions[view],page=$("#pageContent");
    page.replaceChildren();
    const section=document.createElement("section");section.className="view-page";
    const eyebrow=document.createElement("p");eyebrow.className="eyebrow";eyebrow.textContent="BIBLIOTECA";
    const title=document.createElement("h1");title.textContent=config.title;
    const description=document.createElement("p");description.className="view-description";description.textContent=config.description;
    section.append(eyebrow,title,description);
    const list= view==="bookmarks"?readList(STORAGE.bookmarks):view==="history"?readList(STORAGE.history):[];
    if(view==="downloads"||list.length===0){
      const empty=document.createElement("div");empty.className="empty-state";
      const icon=document.createElement("div");icon.className="empty-icon";icon.textContent=config.icon;
      const message=document.createElement("div");message.textContent=view==="downloads"?"Downloads ainda não estão conectados ao gerenciador nativo.":"Nada por aqui ainda.";
      empty.append(icon,message);section.append(empty);
    }else{
      if(view==="history")section.append(makeButton("Limpar histórico","library-action",()=>{safeWrite(STORAGE.history,[]);renderLibrary(view);}));
      const items=document.createElement("div");items.className="library-list";
      list.forEach((entry,index)=>{
        const url=typeof entry==="string"?entry:entry.url;
        if(typeof url!=="string")return;
        const row=document.createElement("article");row.className="library-item";
        const info=document.createElement("div");info.className="library-item-info";
        const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=url;
        link.addEventListener("click",()=>rememberVisit(url));
        const meta=document.createElement("small");meta.textContent=view==="history"&&entry.visitedAt?new Date(entry.visitedAt).toLocaleString():"Endereço salvo localmente";
        info.append(link,meta);
        const remove=makeButton("Remover","library-action",()=>{const updated=readList(view==="bookmarks"?STORAGE.bookmarks:STORAGE.history);updated.splice(index,1);safeWrite(view==="bookmarks"?STORAGE.bookmarks:STORAGE.history,updated);renderLibrary(view);});
        row.append(info,remove);items.append(row);
      });
      section.append(items);
    }
    page.append(section);
  }
  function setView(view){
    menu.hidden=true;currentView=view;
    $$(".rail-button").forEach(button=>button.classList.toggle("active",button.dataset.view===view));
    if(view==="settings"){openSettings();return;}
    const page=$("#pageContent");page.innerHTML=view==="home"?homeMarkup:"";
    if(view!=="home")renderLibrary(view);
    bindHomeSearch();
  }
  function bindHomeSearch(){
    const form=$("#homeSearch");if(!form)return;
    form.addEventListener("submit",event=>{event.preventDefault();navigate($("#homeAddress").value);});
  }
  $("#settingsShortcut").addEventListener("click",openSettings);
  $("#closeSettings").addEventListener("click",closeSettings);
  $("#doneSettings").addEventListener("click",closeSettings);
  scrim.addEventListener("click",closeSettings);
  $("#menuButton").addEventListener("click",()=>{menu.hidden=!menu.hidden;});
  document.addEventListener("click",event=>{if(!menu.hidden&&!menu.contains(event.target)&&event.target!==$("#menuButton"))menu.hidden=true;});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){if(panel.classList.contains("open"))closeSettings();menu.hidden=true;}});
  document.addEventListener("click",event=>{const button=event.target.closest("[data-view]");if(button)setView(button.dataset.view);});
  motionInputs.forEach(input=>input.addEventListener("change",()=>{settings.motion=input.value;persistSettings();applySettings();}));
  presets.forEach(button=>button.addEventListener("click",()=>{
    settings.preset=button.dataset.preset;
    if(settings.preset==="balanced")Object.assign(settings,{unloadTabs:true,backgroundWork:false,saveMotion:true});
    if(settings.preset==="performance")Object.assign(settings,{unloadTabs:true,backgroundWork:true,saveMotion:true});
    if(settings.preset==="memory")Object.assign(settings,{unloadTabs:true,backgroundWork:false,saveMotion:true});
    persistSettings();applySettings();
  }));
  [["unloadTabs","unloadTabs"],["backgroundWork","backgroundWork"],["saveMotion","saveMotion"]].forEach(([id,key])=>$("#"+id).addEventListener("change",event=>{settings[key]=event.target.checked;settings.preset="custom";persistSettings();applySettings();}));
  const welcome=$("#welcome");
  let welcomed=false;try{welcomed=localStorage.getItem(STORAGE.welcome)==="1";}catch{}
  if(!welcomed)welcome.hidden=false;
  $("#welcomeContinue").addEventListener("click",()=>{try{localStorage.setItem(STORAGE.welcome,"1");}catch{}welcome.hidden=true;openSettings();});
  $("#searchForm").addEventListener("submit",event=>{event.preventDefault();navigate($("#address").value);});
  bindHomeSearch();
  $("#newTab").addEventListener("click",()=>{$("#address").value="";$("#address").focus();setView("home");});
  $("#reload").addEventListener("click",()=>{const value=$("#address").value;if(value)navigate(value);});
  $("#back").addEventListener("click",()=>history.back());
  $("#forward").addEventListener("click",()=>history.forward());
  $("#bookmarkCurrent").addEventListener("click",()=>{
    const value=normalizeAddress($("#address").value);
    if(!value){setView("bookmarks");return;}
    const bookmarks=readList(STORAGE.bookmarks);
    if(!bookmarks.includes(value))bookmarks.unshift(value);
    safeWrite(STORAGE.bookmarks,bookmarks);
    $("#bookmarkCurrent").textContent="★";
  });
  applySettings();
})();