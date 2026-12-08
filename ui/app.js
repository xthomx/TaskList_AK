"use strict";
const KEY = "tasklist_ak_v1";      // klucz localStorage (tylko gdy uruchomiono w zwykłej przeglądarce)
const DESKTOP = !!window.__DESKTOP__;

/* ---- ikony (SVG w kolorze tekstu): <i data-ic="nazwa"></i> w HTML, ic("nazwa") w kodzie ---- */
const ICON_PATHS = {
  edit:     '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M13.5 6.5l3 3"/>',
  trash:    '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  calnext:  '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 15h7m-2.8-2.8L15.5 15l-2.8 2.8"/>',
  calcheck: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  folder:   '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2.5h6.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
  save:     '<path d="M5 4h11l3.5 3.5V18a2 2 0 0 1-2 2h-12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  saveas:   '<path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M12 12v6M9 15h6"/>',
  download: '<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"/>',
  upload:   '<path d="M12 16V5m0 0L8 9m4-4l4 4M5 19h14"/>',
  mail:     '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
  check:    '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  close:    '<path d="M6 6l12 12M18 6L6 18"/>',
  bell:     '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
  bellOff:  '<path d="M6 16v-5a6 6 0 0 1 9-5.2M18 11v5l1.5 2H8M10 20a2 2 0 0 0 4 0M4 4l16 16"/>',
  clock:    '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  move:     '<path d="M5 12h14m0 0l-5-5m5 5l-5 5"/>',
  plus:     '<path d="M12 5v14M5 12h14"/>',
  refresh:  '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  help:     '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.6a2.4 2.4 0 1 1 3.5 2.1c-.8.5-1.2 1-1.2 2M12 16.9v.1"/>',
  user:     '<circle cx="12" cy="8" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  users:    '<circle cx="9" cy="8" r="3.2"/><path d="M3 19a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14a5.5 5.5 0 0 1 3 5"/>',
  tasks:    '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8.5 9l1.5 1.5L13 7.5M8.5 15l1.5 1.5 3-3M15 9.5h2.5M15 15.5h2.5"/>',
  tiles:    '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  rows:     '<path d="M4 6h16M4 12h16M4 18h16"/>',
  sun:      '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
  moon:     '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  filter:   '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>',
  sliders:  '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  eye:      '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeOff:   '<path d="M3 3l18 18M10.6 6a9.6 9.6 0 0 1 1.4-.1c6 0 9.5 6.1 9.5 6.1a16 16 0 0 1-3 3.7M6.6 7.4A15.7 15.7 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4-.9M9.9 9.9a2.8 2.8 0 0 0 4 4"/>',
  list:     '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20"/><circle cx="4.5" cy="6.5" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="17.5" r="1" fill="currentColor"/>'
};
const ic = name => `<svg class="ic" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
const xdelBtn = t => `<button class="xdel" type="button" data-del="${esc(t.id)}" title="Usuń zadanie" aria-label="Usuń zadanie">${ic("trash")}</button>`;     // kosz w prawym dolnym rogu elementu
document.querySelectorAll("[data-ic]").forEach(e => { e.innerHTML = ic(e.dataset.ic); });
const HOUR = 48;                 // px na godzinę
const SNAP = 15;                 // minuty
const MONTHS = ["styczeń","luty","marzec","kwiecień","maj","czerwiec","lipiec","sierpień","wrzesień","październik","listopad","grudzień"];
const DOW = ["Pon","Wt","Śr","Czw","Pt","Sob","Nd"];
const DOW_FULL = ["Poniedziałek","Wtorek","Środa","Czwartek","Piątek","Sobota","Niedziela"];


let tasks = [], people = [];
let filterPersons = new Set(), filterPrios = new Set(), filterProgs = new Set();   // puste zbiory = bez filtra; w filterPersons "__none" = nieprzypisane
const anyFilter = () => filterPersons.size + filterPrios.size + filterProgs.size > 0;
const presetPersons = () => { const ids = [...filterPersons].filter(x => x !== "__none"); return ids.length === 1 && !filterPersons.has("__none") ? ids : []; };   // nowe zadanie dostaje osobę z filtra, gdy wybrano jedną
function clearFilters(){ filterPersons.clear(); filterPrios.clear(); filterProgs.clear(); }
let listScope = "all", hideDone = false;
let view = "month", layout = "board";      // layout: tydzień/dzień jako kafelki (board) albo siatka godzinowa (grid)
let cur = new Date(); cur.setHours(0,0,0,0);
let drag = null;                 // {id, offY}
let started = false, readOnly = false, saveTimer = null, chain = Promise.resolve();
/* tryb „tylko do odczytu” (wersja PWA / telefon): bez edycji zadań i bez zapisu do OneDrive; dane tylko się wczytuje */
let roMode = false;
const RO_SEL = ".ccheck,[data-check],.xdel,[data-del],[data-sel],[data-mv],[data-sel-id],[data-sel-all],.selbar,.badd,[data-add],[data-addslot],.tinp,[data-rzd],[data-rz],[data-rzs],#add,#ppl,#fNext,#del,#imp,#gimp,#xlsImpL,#gxlsImp,#mailOpen";
function setReadOnly(on){
  roMode = !!on; document.body.classList.toggle("ro", roMode);
  const b = document.getElementById("roBadge"); if(b) b.hidden = !roMode;
  if(!DESKTOP){ try{ localStorage.setItem(KEY + "_ro", roMode ? "1" : "0"); }catch(e){} }
  if(started) render();
}
window.setReadOnly = setReadOnly; window.isReadOnly = () => roMode;
for(const ev of ["click", "dblclick", "mousedown", "dragstart", "drop", "change", "input", "contextmenu", "keydown"]){
  document.addEventListener(ev, e => {                    // w trybie tylko do odczytu zablokuj każdą zmianę, zanim dotrze do właściwej obsługi
    if(!roMode || !e.target || !e.target.closest) return;
    if(ev === "dragstart" || ev === "drop" || ev === "contextmenu" || e.target.closest(RO_SEL)){
      if(ev === "keydown" && e.key === "Tab") return;
      e.stopImmediatePropagation(); if(ev !== "change" && ev !== "input") e.preventDefault();
    }
  }, true);
}
const api = () => window.pywebview && window.pywebview.api;
const errText = e => (e && (e.message || e.toString())) || "nieznany błąd";
function note(msg, ok){ const el = document.getElementById("note"); el.textContent = msg || ""; el.hidden = !msg; el.classList.toggle("ok", !!ok); }
let dataPath = "", fileInfo = null, groupInfo = null, localInfo = null, saveErr = false, syncErr = {file: "", group: "", local: ""}, rev = 0;     // zapamiętany plik Excela: {name, path, dirty}
function showGroup(){
  const g = groupInfo, tag = document.getElementById("groupTag");
  const lg = document.getElementById("locGroup");
  if(lg){ lg.textContent = g ? g.path : "nie wybrano — kliknij, aby wybrać"; lg.classList.toggle("none", !g); }
  showFile();
  if(!DESKTOP || !g){ tag.hidden = true; return; }
  tag.hidden = false; tag.title = g.path;
  tag.innerHTML = GROUP_ICO + esc(g.name) + (syncErr.group ? " ⚠ nie zapisano" : g.dirty ? " ● zapisywanie…" : " ✓ zapisano") +
    (g.offline ? "<br>⚠ plik niedostępny — pracujesz na kopii" : "");
  tag.title = g.path + (syncErr.group ? "\n" + syncErr.group : "");
  tag.classList.toggle("dirty", !!(syncErr.group || g.offline));
}
function showLocal(){
  const l = localInfo, lj = document.getElementById("locJson");
  if(lj){ lj.textContent = l ? l.path : "nie wybrano — kliknij, aby wybrać"; lj.classList.toggle("none", !l); }
}
function showFile(){
  const ld = document.getElementById("locData"), lx = document.getElementById("locXls");
  if(ld) ld.textContent = DESKTOP ? (dataPath || "—") : "pamięć przeglądarki (localStorage)";
  if(lx){ lx.textContent = fileInfo ? fileInfo.path : "nie wybrano"; lx.classList.toggle("none", !fileInfo); }
  const el = document.getElementById("fileTag");
  if(!DESKTOP || !fileInfo){ el.hidden = true; return; }
  el.hidden = false; el.title = fileInfo.path + (syncErr.file ? "\n" + syncErr.file : "");
  el.textContent = "📄 " + fileInfo.name + (syncErr.file ? " ⚠ nie zapisano" : fileInfo.dirty ? " ● zapisywanie…" : " ✓ zapisano");
  el.classList.toggle("dirty", !!syncErr.file);
}

/* ---- zapis: w aplikacji do pliku w folderze dane\ obok programu, w przeglądarce do localStorage ---- */
const currentData = () => ({people, tasks});
/* ---- status zadania: oczekujące (domyślny) / w trakcie / zrobione + postęp 0–100 co 25 ---- */
const STATUS = {
  pending:  {icon: "⚪", label: "Oczekujące"},
  progress: {icon: "🔄", label: "W trakcie"},
  done:     {icon: "✅", label: "Zrobione"}
};
const STEPS = [0, 25, 50, 75, 100];
/* ---- kolor zadania: domyślnie wg priorytetu, można wybrać własny ---- */
const PALETTE = ["#d9453d", "#e8833a", "#e0a100", "#2e9e5b", "#1fa5a0", "#3b6cf6", "#6b5be6", "#a855c7", "#e0529c", "#7a8499"];
const colorStyle = t => t.color ? `--tc:${t.color};` : "";
function applyStatus(t, s){        // zrobione = 100%, oczekujące = 0%
  t.status = s;
  if(s === "done") t.progress = 100;
  else if(s === "pending") t.progress = 0;
  else if(t.progress === 0) t.progress = 25;
  else if(t.progress === 100) t.progress = 50;
}
function applyProgress(t, p){      // 100% = zrobione; postęp > 0 = w trakcie
  t.progress = p;
  if(p === 100) t.status = "done";
  else if(t.status === "done") t.status = p > 0 ? "progress" : "pending";
  else if(p > 0) t.status = "progress";
}
function fixTask(t){               // wersje < 1.2 miały tylko pole done
  const o = Object.assign({assignees: []}, t);
  o.status = STATUS[o.status] ? o.status : (o.done ? "done" : "pending");
  delete o.done;
  if(!o.end_date || o.end_date < o.date) o.end_date = o.date;       // zadanie wielodniowe: end_date > date
  if(o.end_date > o.date){ o.start = ""; o.end = ""; }
  o.calendar = o.calendar === "group" ? "group" : "local";          // prywatny (domyślny) albo grupowy
  o.series = typeof o.series === "string" ? o.series : "";
  o.color = /^#[0-9a-fA-F]{6}$/.test(o.color || "") ? o.color.toLowerCase() : "";   // pusty = kolor wg priorytetu
  if(o.status === "done") o.progress = 100; else if(!STEPS.includes(o.progress)) o.progress = 0;
  return o;
}
function normalize(d){        // akceptuje stary format (sama lista zadań z wersji 1.0)
  if(Array.isArray(d)) d = {people: [], tasks: d};
  if(!d || !Array.isArray(d.tasks)) throw new Error("Nieprawidłowy format danych.");
  const ppl = Array.isArray(d.people) ? d.people : [];
  return {people: ppl, tasks: d.tasks.map(fixTask)};
}
function save(){
  rev++; scheduleSync();
  if(!DESKTOP){ try{ localStorage.setItem(KEY, JSON.stringify(currentData())); }catch(e){} return; }
  if(readOnly) return;
  clearTimeout(saveTimer); saveTimer = setTimeout(flush, 150);
}
function flush(){
  clearTimeout(saveTimer);
  if(!DESKTOP || readOnly) return chain;
  const snap = JSON.parse(JSON.stringify(currentData()));
  chain = chain.then(() => api().save_data(snap)).then(res => {
    if(fileInfo && res && typeof res === "object"){ fileInfo.dirty = !!res.dirty; showFile(); }
    if(groupInfo && res && typeof res === "object"){ groupInfo.dirty = !!res.group_dirty; showGroup(); }
    if(localInfo && res && typeof res === "object"){ localInfo.dirty = !!res.local_dirty; showLocal(); }
    if(saveErr){ saveErr = false; note(""); }
  }).catch(e => { saveErr = true; note("Zapis nie powiódł się: " + errText(e)); });
  return chain;
}
let savedView = null;
function saveView(){
  if(view === savedView) return; savedView = view;
  if(DESKTOP){ if(api()) api().set_view(view).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_view", view); }catch(e){} }
}
/* ---- motyw jasny / ciemny: wybór użytkownika ma pierwszeństwo, bez wyboru obowiązuje motyw systemu ---- */
let theme = "";                                  // "" = wg systemu, "light" lub "dark"
let showList = true;                              // lista zadań pod kalendarzem (miesiąc / tydzień)
let monthTop = null;                              // widok miesiąca przewijany kółkiem co tydzień: poniedziałek górnego wiersza (null = początek miesiąca)
let reminders = true, notified = new Set(), snoozed = new Map();      // przypomnienia o zadaniach z godziną
const systemDark = () => !!(window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
const effectiveTheme = () => theme || (systemDark() ? "dark" : "light");
function applyTheme(){
  if(theme) document.documentElement.setAttribute("data-theme", theme); else document.documentElement.removeAttribute("data-theme");
  document.querySelectorAll("#themeSeg .btn").forEach(b => b.classList.toggle("active", b.dataset.t === effectiveTheme()));
}
function saveTheme(){
  if(DESKTOP){ if(api()) api().set_theme(theme).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_theme", theme); }catch(e){} }
}
let savedLayout = null;
function saveLayout(){
  if(layout === savedLayout) return; savedLayout = layout;
  if(DESKTOP){ if(api()) api().set_layout(layout).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_layout", layout); }catch(e){} }
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const pad = n => String(n).padStart(2,"0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse = s => { const [y,m,d] = s.split("-").map(Number); return new Date(y,m-1,d); };
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const mondayOf = d => addDays(d, -((d.getDay()+6)%7));
const toMin = t => { const [h,m] = t.split(":").map(Number); return h*60+m; };
const toHM = m => { m = Math.max(0, Math.min(1440, m)); return `${pad(Math.floor(m/60)%24)}:${pad(m%60)}`; };
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const byTime = (a,b) => (a.start||"").localeCompare(b.start||"") || a.title.localeCompare(b.title);
const personName = id => { const p = people.find(x => x.id === id); return p ? p.name : ""; };
const namesOf = t => (t.assignees || []).map(personName).filter(Boolean);
const sortedPeople = () => [...people].sort((a, b) => a.name.localeCompare(b.name, "pl"));
// osoby zapisujemy jako „Nazwisko Imię”; na kafelkach skrót: „Nazwisko I.”
const shortName = n => { const w = n.split(/\s+/).filter(Boolean); return w.length > 1 ? w[0] + " " + w[1][0].toUpperCase() + "." : (w[0] || ""); };
const matchesFilter = t => {  const as = t.assignees || [];  const personOk = !filterPersons.size || as.some(a => filterPersons.has(a)) || (filterPersons.has("__none") && !as.length);  return personOk && calVisible(calOf(t)) && (showDone || t.status !== "done") && (!filterPrios.size || filterPrios.has(t.priority)) && (!filterProgs.size || filterProgs.has(t.progress));};
/* ---- kalendarz: prywatny / grupowy — wybór decyduje, gdzie trafiają nowe zadania; zadania grupowe mają ikonę ---- */
let curCal = "local", calOnly = false, showDone = true, showOver = true;      // showDone: pokaż / ukryj zadania zakończone (zapamiętywane)
const calOf = t => t.calendar === "group" ? "group" : "local";
// widoczność kalendarzy: calOnly=false → oba naraz; calOnly=true → tylko curCal. curCal to też kalendarz dla nowych zadań.
const calVisible = c => !calOnly || curCal === c;
const GROUP_ICO = `<svg class="gmk" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-label="Zadanie grupowe"><title>Zadanie grupowe</title>${ICON_PATHS.users}</svg>`;
const gmk = t => calOf(t) === "group" ? GROUP_ICO : "";
function saveCal(){
  if(DESKTOP){ if(api()) api().set_calendar(curCal, calOnly).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_cal", curCal + (calOnly ? "|only" : "")); }catch(e){} }
}
function renderCalSwitch(){
  document.querySelectorAll("#calSeg .btn").forEach(b => { const on = calVisible(b.dataset.cal); b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
  const sd = document.getElementById("showDone"); sd.classList.toggle("active", showDone); sd.setAttribute("aria-pressed", showDone);
  const so = document.getElementById("showOver"); so.classList.toggle("active", showOver); so.setAttribute("aria-pressed", showOver);
  document.getElementById("calSw").dataset.cal = curCal;
  const add = document.getElementById("add");
  if(add) add.title = "Nowe zadanie w kalendarzu: " + (curCal === "group" ? "grupowym" : "prywatnym");
}
const visibleTasks = () => tasks.filter(matchesFilter);
/* ---- zadania wielodniowe i przesuwanie ---- */
const endOf = t => t.end_date || t.date;
const isMulti = t => endOf(t) > t.date;
const occursOn = (t, ds) => t.date <= ds && ds <= endOf(t);
const dayNum = s => { const [y, m, d] = s.split("-").map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const daysBetween = (a, b) => Math.round(dayNum(b) - dayNum(a));
function shiftBy(t, n){ t.date = iso(addDays(parse(t.date), n)); t.end_date = iso(addDays(parse(endOf(t)), n)); }
const moveToDate = (t, ds) => shiftBy(t, daysBetween(t.date, ds));
// w komórce dnia: najpierw zadania wielodniowe (stała kolejność, by paski się wyrównywały), potem wg godziny
const daySort = (a, b) => (isMulti(b) - isMulti(a)) || (isMulti(a) && (a.date.localeCompare(b.date) || a.id.localeCompare(b.id))) || byTime(a, b);
const tasksOn = ds => visibleTasks().filter(t => occursOn(t, ds)).sort(daySort);

/* ================= render ================= */
function renderCal(){
  const cal = document.getElementById("cal");
  if(daySummary()) renderDaySummary(cal);                    // widok „Dzień” w trybie kafelków: podsumowanie dnia
  else if(view === "month") renderMonth(cal);                // miesiąc: klasyczny kalendarz (siatka lub kafelki)
  else if(layout === "board") renderBoard(cal);
  else renderTimeGrid(cal, view === "week");
}
function render(){
  hideTip();
  pruneSel(); updateMoveButtons();
  document.getElementById("main").classList.toggle("nolist", !showList);
  updateListBtn();
  document.getElementById("main").classList.toggle("today-mode", daySummary());
  todayBtn.classList.toggle("active", daySummary() && iso(cur) === iso(new Date()));
  document.querySelectorAll("#views .btn").forEach(b => b.classList.toggle("active", b.dataset.v === view));
  layoutSeg.hidden = false;
  applyTheme();
  document.querySelectorAll("#layoutSeg .btn").forEach(b => b.classList.toggle("active", b.dataset.l === layout));
  renderFilters(); renderCalSwitch();
  renderCal();
  renderList();
  saveView(); saveLayout();
}

function setTitle(s){ document.getElementById("title").textContent = s; }

// ds = dzień, w którego komórce rysujemy kafelek (zadania wielodniowe łączą się między dniami)
function chipHTML(t, ds){
  const multi = isMulti(t), end = endOf(t), dow = ds ? (parse(ds).getDay() + 6) % 7 : 0;
  const lj = multi && ds && ds !== t.date && dow !== 0;          // połączony z poprzednim dniem
  const rj = multi && ds && ds !== end && dow !== 6;             // połączony z następnym dniem
  const time = t.start ? t.start + " " : "";
  const names = namesOf(t), who = names.length ? ` <span class="who">· ${esc(names.map(shortName).join(", "))}</span>` : "";
  const tip = esc(t.title) + (names.length ? " — " + esc(names.join(", ")) : "") + (multi ? ` (${fmtShort(t)})` : "") + (t.series ? " 🔁" : "");
  let pg = t.progress;                                            // postęp rozłożony na wszystkie dni zadania
  if(multi && ds){ const n = daysBetween(t.date, end) + 1, i = daysBetween(t.date, ds); pg = Math.round(Math.min(1, Math.max(0, (t.progress / 100 - i / n) * n)) * 100); }
  const label = lj ? "&nbsp;" : `${gmk(t)}${stIcon(t)}${t.series ? '<span class="sti">🔁</span>' : ""}${time}${esc(t.title)}${who}`;
  const handle = ds && ds === end ? `<span class="rzd" data-rzd="${t.id}" title="Przeciągnij, aby zmienić liczbę dni"></span>` : "";
  return `<span class="chip p${t.priority} st-${t.status}${lj ? " lj" : ""}${rj ? " rj" : ""}" style="${colorStyle(t)}--pg:${pg}%" draggable="true" data-id="${t.id}">${label}${xdelBtn(t)}${handle}</span>`;
}
const stIcon = t => t.status === "pending" ? "" : `<span class="sti">${STATUS[t.status].icon}</span>`;

/* ---- filtry w panelu: osoby (wielokrotny wybór), priorytet, postęp ---- */
function renderFilters(){
  for(const id of [...filterPersons]) if(id !== "__none" && !people.some(p => p.id === id)) filterPersons.delete(id);   // osoba usunięta
  const names = sortedPeople().filter(p => filterPersons.has(p.id)).map(p => shortName(p.name));
  if(filterPersons.has("__none")) names.unshift("Nieprzypisane");
  fpSummary.textContent = !names.length ? "Wszystkie osoby" : names.length <= 2 ? names.join(", ") : `${names.slice(0, 2).join(", ")} +${names.length - 2}`;
  fpList.innerHTML = `<label class="fp-item"><input type="checkbox" data-fp="__none"${filterPersons.has("__none") ? " checked" : ""}><span>Nieprzypisane</span></label>` +
    sortedPeople().map(p => `<label class="fp-item"><input type="checkbox" data-fp="${esc(p.id)}"${filterPersons.has(p.id) ? " checked" : ""}><span>${esc(p.name)}</span></label>`).join("") +
    (people.length ? "" : `<div class="empty">Brak osób — dodaj je w oknie „Osoby”.</div>`);
  fpList.querySelectorAll("[data-fp]").forEach(c => c.onchange = () => { c.checked ? filterPersons.add(c.dataset.fp) : filterPersons.delete(c.dataset.fp); render(); });
  fPrioChips.innerHTML = [[1, "Niski"], [2, "Średni"], [3, "Wysoki"]].map(([v, l]) =>
    `<button type="button" class="chipf p${v}${filterPrios.has(v) ? " on" : ""}" data-fprio="${v}" aria-pressed="${filterPrios.has(v)}">${l}</button>`).join("");
  fProgChips.innerHTML = [0, 25, 50, 75, 100].map(v =>
    `<button type="button" class="chipf${filterProgs.has(v) ? " on" : ""}" data-fprog="${v}" aria-pressed="${filterProgs.has(v)}">${v}%</button>`).join("");
  fPrioChips.querySelectorAll("[data-fprio]").forEach(b => b.onclick = () => { const v = +b.dataset.fprio; filterPrios.has(v) ? filterPrios.delete(v) : filterPrios.add(v); render(); });
  fProgChips.querySelectorAll("[data-fprog]").forEach(b => b.onclick = () => { const v = +b.dataset.fprog; filterProgs.has(v) ? filterProgs.delete(v) : filterProgs.add(v); render(); });
  const nf = filterPersons.size + filterPrios.size + filterProgs.size;           // liczba aktywnych filtrów widoczna także przy zwiniętej sekcji
  const ttl = secFilter.querySelector(".sechead span"); if(ttl) ttl.textContent = nf ? `Filtry (${nf})` : "Filtry";
  fClear.hidden = !anyFilter();
  secFilter.classList.toggle("active", anyFilter());
}
document.querySelectorAll("#calSeg .btn").forEach(b => b.onclick = () => {
  const c = b.dataset.cal, other = c === "local" ? "group" : "local";
  if(calVisible(c)){
    if(!calVisible(other)) return;                 // co najmniej jeden kalendarz musi zostać widoczny
    curCal = other; calOnly = true;                // wyłącz ten, zostaje drugi (tam trafiają nowe zadania)
  } else calOnly = false;                          // włącz oba; nowe zadania nadal trafiają do dotychczasowego kalendarza
  saveCal(); render();
});
document.getElementById("showDone").onclick = () => {
  showDone = !showDone;
  if(DESKTOP){ if(api()) api().set_show_done(showDone).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_done", showDone ? "1" : "0"); }catch(err){} }
  render();
};
document.getElementById("showOver").onclick = () => {
  showOver = !showOver;
  if(DESKTOP){ if(api()) api().set_show_overdue(showOver).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_over", showOver ? "1" : "0"); }catch(err){} }
  render();
};
fClear.onclick = () => { clearFilters(); render(); };
document.addEventListener("click", e => { const d = document.getElementById("fpMenu"); if(d && d.open && !d.contains(e.target)) d.open = false; });

function renderMonth(main){
  const start = monthTop ? new Date(monthTop) : mondayOf(new Date(cur.getFullYear(), cur.getMonth(), 1));
  const anchor = addDays(start, 17);                                 // środek siatki wyznacza „bieżący” miesiąc (tytuł, przyciemnianie dni)
  setTitle(`${MONTHS[anchor.getMonth()]} ${anchor.getFullYear()}`);
  const todayS = iso(new Date());
  const tiles = layout === "board";                                  // miesiąc jako kalendarz: zadania jako chipy (siatka) albo karty (kafelki)
  let h = `<div class="month${tiles ? " tiles" : ""}"><div class="dow wkh" title="Numer tygodnia (ISO)">Tydz.</div>` + DOW.map((d, i) => `<div class="dow${i >= 5 ? " wkd" : ""}"><span class="dfull">${DOW_FULL[i]}</span><span class="dabbr">${d}</span></div>`).join("");
  for(let i=0;i<42;i++){
    const d = addDays(start,i), ds = iso(d);
    if(i % 7 === 0){ const wn = isoWeek(d), cw = isoWeek(new Date()) === wn && ds <= todayS && todayS <= iso(addDays(d, 6)); h += `<div class="wknum${cw ? " now" : ""}" data-gotoweek="${ds}" title="Tydzień ${wn} — kliknij, aby otworzyć widok tygodnia">${wn}</div>`; }
    const cls = ["cell", d.getMonth()!==anchor.getMonth()?"other":"", d.getDay()%6===0?"weekend":"", ds===todayS?"today":""].join(" ");
    h += `<div class="${cls}" data-date="${ds}"><span class="daynum" data-goto="${ds}">${d.getDate()}</span>` +
         (tiles ? tasksOn(ds).sort((a, b) => (a.status === "done") - (b.status === "done")).map(t => cardHTML(t, ds, false, true)).join("")
                : tasksOn(ds).map(t => chipHTML(t, ds)).join("")) + `</div>`;
  }
  main.innerHTML = h + "</div>";

  main.querySelectorAll(".cell").forEach(c => {
    c.addEventListener("dblclick", e => { if(!e.target.closest(".chip")) openDialog(null, c.dataset.date); });
    c.addEventListener("dragover", e => { if(drag || ext(e)){ e.preventDefault(); c.classList.add("over"); } });
    c.addEventListener("dragleave", () => c.classList.remove("over"));
    c.addEventListener("drop", e => {
      e.preventDefault(); c.classList.remove("over");
      if(drag){ const t = byId(drag.id); if(t){ shiftBy(t, daysBetween(drag.grab, c.dataset.date)); save(); render(); } }
      else if(ext(e)) handleMailDrop(e.dataTransfer, c.dataset.date);
    });
  });
  bindChips(main);
  bindSpanHandles(main);
  if(tiles) bindChecks(main);
  main.querySelectorAll("[data-goto]").forEach(s => s.onclick = () => { cur = parse(s.dataset.goto); view = "day"; render(); });
  main.querySelectorAll("[data-gotoweek]").forEach(c => c.onclick = () => { cur = parse(c.dataset.gotoweek); view = "week"; render(); });
}

function bindChips(root){
  root.querySelectorAll("[data-id]").forEach(el => {
    el.addEventListener("dragstart", e => {
      const r = el.getBoundingClientRect();
      const t = byId(el.dataset.id), holder = el.closest("[data-date]");      // dzień, w którym chwycono kafelek
      drag = { id: el.dataset.id, offY: e.clientY - r.top, grab: (holder && holder.dataset.date) || (t && t.date) };
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", el.dataset.id);
      setTimeout(() => el.classList.add("dragging"), 0);
    });
    el.addEventListener("dragend", () => { drag = null; el.classList.remove("dragging"); });
    el.addEventListener("click", e => { e.stopPropagation(); openDialog(el.dataset.id); });
  });
}

// rozciąganie zadania na kolejne dni: przeciągnij prawą krawędź kafelka (miesiąc, pasek „cały dzień”)
function bindSpanHandles(root){
  root.querySelectorAll("[data-rzd]").forEach(h => { h.addEventListener("click", e => e.stopPropagation()); h.addEventListener("mousedown", e => {
    e.preventDefault(); e.stopPropagation();
    const t = byId(h.dataset.rzd); if(!t) return;
    h.parentElement.draggable = false;
    let target = endOf(t);
    const cells = () => root.querySelectorAll(".cell[data-date], .allday[data-date]");
    const move = m => {
      const el = document.elementFromPoint(m.clientX, m.clientY), c = el && el.closest(".cell[data-date], .allday[data-date]");
      if(!c) return;
      target = c.dataset.date < t.date ? t.date : c.dataset.date;
      cells().forEach(x => x.classList.toggle("resz", x.dataset.date >= t.date && x.dataset.date <= target));
    };
    const up = () => {
      document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up);
      cells().forEach(x => x.classList.remove("resz"));
      if(target !== endOf(t)){
        if(target > t.date && t.start && !confirm("Zadanie wielodniowe jest całodniowe — godziny zostaną usunięte. Kontynuować?")){ render(); return; }
        t.end_date = target;
        if(target > t.date){ t.start = ""; t.end = ""; }
        save(); note("");
      }
      render();
    };
    document.addEventListener("mousemove", move); document.addEventListener("mouseup", up);
  }); });
}

/* ---- week / day ---- */
function layoutDay(list){
  // układ nakładających się zadań w kolumnach
  const evs = list.map(t => ({t, s: toMin(t.start), e: Math.max(toMin(t.start)+30, t.end ? toMin(t.end) : toMin(t.start)+60)}))
                  .sort((a,b) => a.s - b.s || a.e - b.e);
  const groups = []; let g = null, gEnd = -1;
  for(const ev of evs){
    if(!g || ev.s >= gEnd){ g = []; groups.push(g); gEnd = ev.e; } else gEnd = Math.max(gEnd, ev.e);
    g.push(ev);
  }
  for(const grp of groups){
    const cols = [];
    for(const ev of grp){
      let c = cols.findIndex(end => end <= ev.s);
      if(c < 0){ c = cols.length; cols.push(0); }
      cols[c] = ev.e; ev.c = c;
    }
    grp.forEach(ev => ev.n = cols.length);
  }
  return evs;
}

/* ================= widok kafelkowy (tydzień / dzień): kolumna „Zaległe” + kolumny dni z kartami ================= */
const MONTHS_GEN = ["stycznia","lutego","marca","kwietnia","maja","czerwca","lipca","sierpnia","września","października","listopada","grudnia"];
const MONTHS_SHORT = ["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","paź","lis","gru"];
const WEEKDAYS = ["Niedziela","Poniedziałek","Wtorek","Środa","Czwartek","Piątek","Sobota"];
let boardAdd = null;                    // dzień, w którym otwarty jest formularz szybkiego dodawania
const shortDate = ds => { const d = parse(ds); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`; };

// kółko na karcie: zrobione ↔ oczekujące
function bindChecks(root){
  root.querySelectorAll("[data-check]").forEach(b => {
    b.addEventListener("click", e => {
      e.stopPropagation();
      const t = byId(b.dataset.check); if(!t) return;
      applyStatus(t, t.status === "done" ? "pending" : "done"); save(); render();
    });
    b.addEventListener("mousedown", e => e.stopPropagation());
  });
}
function cardHTML(t, ds, overdue, compact, selectable, dragSlot){      // selectable: karta w podsumowaniu dnia (pole zaznaczania, bez przeciągania)
  const names = namesOf(t), multi = isMulti(t);
  const note = compact ? "" : ((t.notes || "").split(String.fromCharCode(10)).find(l => l.trim()) || "").trim();
  const meta = [];
  if(overdue) meta.push(`<span class="late">📅 ${shortDate(t.date)}</span>`);
  if(t.start) meta.push(`<span>🕒 ${t.start}${t.end ? "–" + t.end : ""}</span>`);
  if(multi && ds) meta.push(`<span>📅 dzień ${daysBetween(t.date, ds) + 1}/${daysBetween(t.date, endOf(t)) + 1}${selectable ? " · do " + shortDate(endOf(t)) : ""}</span>`);
  if(names.length) meta.push(`<span title="${esc(names.join(", "))}">👥 ${esc(names.map(shortName).join(", "))}</span>`);
  if(t.series) meta.push(`<span title="Zadanie cykliczne">🔁</span>`);
  if(t.status === "progress") meta.push(`<span>🔄 ${t.progress}%</span>`);
  if(selectable) meta.push(`<span class="badge p${t.priority}">${["", "Niski", "Średni", "Wysoki"][t.priority]}</span>`);
  const pick = selectable ? `<label class="csel" title="Zaznacz zadanie"><input type="checkbox" data-sel-id="${esc(t.id)}"${sel.has(t.id) ? " checked" : ""}></label>` : "";
  return `<article class="card p${t.priority} st-${t.status}${selectable ? " big" : ""}" style="${colorStyle(t)}--pg:${t.progress}%" draggable="${selectable && !dragSlot ? "false" : "true"}" data-id="${esc(t.id)}">` + pick +
    `<button class="ccheck" type="button" data-check="${esc(t.id)}" title="${t.status === "done" ? "Cofnij (oczekujące)" : "Oznacz jako zrobione"}">${t.status === "done" ? "✓" : ""}</button>` +
    `<div class="cbody"><div class="ctitle">${gmk(t)}${esc(t.title)}</div>${note ? `<div class="cnote">${esc(note.slice(0, 120))}</div>` : ""}` +
    (meta.length ? `<div class="cmeta">${meta.join("")}</div>` : "") + `</div>${xdelBtn(t)}</article>`;
}

function dayLabel(d, todayS){
  const ds = iso(d), tomorrow = iso(addDays(new Date(), 1));
  const badge = ds === todayS ? `<span class="bbadge">Dziś</span>` : ds === tomorrow ? `<span class="bbadge soft">Jutro</span>` : "";
  return `<span class="bwd">${WEEKDAYS[d.getDay()]}</span><span class="bdate">${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}</span>${badge}`;
}

let boardKey = "", boardScrollX = 0;      // zapamiętane przewinięcie poziome (miesiąc: 30 kolumn)
function renderBoard(main){
  let days;
  if(view === "month"){
    const n = new Date(cur.getFullYear(), cur.getMonth() + 1, 0).getDate();
    days = Array.from({length: n}, (_, i) => new Date(cur.getFullYear(), cur.getMonth(), i + 1));
    setTitle(`${MONTHS[cur.getMonth()]} ${cur.getFullYear()}`);
  } else if(view === "week"){
    days = Array.from({length: 7}, (_, i) => addDays(mondayOf(cur), i));
    const a = days[0], b = days[6];
    setTitle(`Tydzień ${isoWeek(a)} · ${a.getDate()} ${MONTHS[a.getMonth()].slice(0,3)} – ${b.getDate()} ${MONTHS[b.getMonth()].slice(0,3)} ${b.getFullYear()}`);
  } else {
    days = [new Date(cur)];
    setTitle(`${DOW[(cur.getDay()+6)%7]}, ${cur.getDate()} ${MONTHS[cur.getMonth()]} ${cur.getFullYear()}`);
  }
  const key = view + iso(days[0]), oldBoard = main.querySelector(".board");
  if(oldBoard && key === boardKey) boardScrollX = oldBoard.scrollLeft;

  const todayS = iso(new Date());
  const overdue = visibleTasks().filter(t => t.status !== "done" && endOf(t) < todayS).sort(byDue);
  let h = `<div class="board${view === "month" ? " bmonth" : ""}">`;
  if(showOver) h += `<section class="bcol bover"><header><b>Zaległe</b><span class="bcount">${overdue.length}</span>` +
       (overdue.length ? `<button class="blink" id="bResched" type="button">Zmień termin</button>` : "") + `</header>` +
       `<div class="bcards">${overdue.map(t => cardHTML(t, null, true)).join("") || `<div class="bempty">Brak zaległych zadań 🎉</div>`}</div></section>`;
  for(const d of days){
    const ds = iso(d);
    const list = tasksOn(ds).sort((a, b) => (a.status === "done") - (b.status === "done"));   // zrobione na dole
    h += `<section class="bcol${ds === todayS ? " today" : ""}${d.getDay() % 6 === 0 ? " weekend" : ""}" data-date="${ds}"><header data-goto="${ds}" title="Otwórz widok tego dnia"><div class="bhead">${dayLabel(d, todayS)}</div><span class="bcount">${list.length}</span></header>` +
         `<div class="bcards">${list.map(t => cardHTML(t, ds, false)).join("")}</div>` +
         `<div class="bfree"><div class="badd" data-add="${ds}"><button class="bplus" type="button">＋ Dodaj zadanie</button></div><div class="bdrop"><span>Upuść tutaj</span></div></div></section>`;
  }
  main.innerHTML = h + `</div>`;
  const board = main.querySelector(".board");
  if(key === boardKey) board.scrollLeft = boardScrollX;                    // ta sama strona: zachowaj przewinięcie
  else {                                                                   // nowy okres: w miesiącu przewiń do dzisiaj
    boardKey = key; boardScrollX = 0;
    const t = board.querySelector(".bcol.today");
    if(t && view === "month") board.scrollLeft = Math.max(0, t.offsetLeft - (board.querySelector(".bover") ? board.querySelector(".bover").offsetWidth : 0) - 32);
    else if(t && isPhone() && view === "week") board.scrollLeft = Math.max(0, t.getBoundingClientRect().left - board.getBoundingClientRect().left + board.scrollLeft - 8);    // telefon: od razu dzisiejszy dzień, zaległe są po lewej
  }

  // przeciąganie kart między dniami
  main.querySelectorAll(".bcol[data-date]").forEach(c => {
    c.addEventListener("dragover", e => { if(drag || ext(e)){ e.preventDefault(); c.classList.add("over"); } });
    c.addEventListener("dragleave", e => { if(!c.contains(e.relatedTarget)) c.classList.remove("over"); });
    c.addEventListener("drop", e => {
      e.preventDefault(); c.classList.remove("over");
      if(drag){ const t = byId(drag.id); if(t){ shiftBy(t, daysBetween(drag.grab, c.dataset.date)); save(); render(); } }
      else if(ext(e)) handleMailDrop(e.dataTransfer, c.dataset.date);
    });
  });
  bindChips(main);
  main.querySelectorAll("[data-goto]").forEach(s => s.onclick = () => { cur = parse(s.dataset.goto); view = "day"; render(); });      // klik w nagłówek dnia: widok tego dnia
  bindChecks(main);
  // „Zmień termin” dla zaległych
  const rs = main.querySelector("#bResched");
  if(rs) rs.onclick = e => {
    e.stopPropagation();
    const r = rs.getBoundingClientRect();
    ctx.innerHTML = `<button type="button" class="ctx-item" data-od="today">${ic("calcheck")}<span>Przenieś zaległe na dziś</span></button>` +
                    `<button type="button" class="ctx-item" data-od="overdueNext">${ic("calnext")}<span>Przenieś zaległe na przyszły tydzień</span></button>`;
    ctx.hidden = false;
    ctx.style.left = Math.max(4, Math.min(r.left, innerWidth - 270)) + "px"; ctx.style.top = (r.bottom + 4) + "px";
    ctx.querySelectorAll("[data-od]").forEach(x => x.onclick = () => { hideCtx(); bulkMove(x.dataset.od); });
  };
  // szybkie dodawanie zadania w kolumnie dnia
  main.querySelectorAll(".badd").forEach(box => {
    const ds = box.dataset.add;
    const closeForm = () => { boardAdd = null; box.innerHTML = `<button class="bplus" type="button">＋ Dodaj zadanie</button>`; box.querySelector(".bplus").onclick = openForm; };
    function openForm(){
      boardAdd = ds;
      box.innerHTML = `<div class="bform"><input type="text" class="binp" placeholder="Nazwa zadania" maxlength="300" autocomplete="off">` +
        `<div class="brow"><button type="button" class="btn primary bok">Dodaj</button><button type="button" class="btn bmore">Szczegóły…</button><button type="button" class="btn bno">Anuluj</button></div></div>`;
      const inp = box.querySelector(".binp");
      const add = () => {
        const title = inp.value.trim(); if(!title){ inp.focus(); return; }
        const preset = presetPersons();
        tasks.push({id: uid(), title, date: ds, end_date: ds, start: "", end: "", priority: 1, status: "pending", progress: 0, notes: "", assignees: preset, series: "", calendar: curCal});
        save(); render();                                    // formularz otworzy się ponownie (boardAdd) — kolejne zadanie
      };
      box.querySelector(".bok").onclick = add;
      box.querySelector(".bmore").onclick = () => { const title = inp.value.trim(); closeForm(); openDialog(null, ds, "", {title}); };
      box.querySelector(".bno").onclick = closeForm;
      inp.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); add(); } else if(e.key === "Escape"){ e.preventDefault(); closeForm(); } e.stopPropagation(); });
      inp.focus();
    }
    box.querySelector(".bplus").onclick = openForm;
    if(boardAdd === ds) openForm();
  });
}

function renderTimeGrid(main, isWeek){
  const days = isWeek ? Array.from({length:7}, (_,i) => addDays(mondayOf(cur), i)) : [new Date(cur)];
  if(isWeek){ const a = days[0], b = days[6];
    setTitle(`Tydzień ${isoWeek(a)} · ${a.getDate()} ${MONTHS[a.getMonth()].slice(0,3)} – ${b.getDate()} ${MONTHS[b.getMonth()].slice(0,3)} ${b.getFullYear()}`);
  } else setTitle(`${DOW[(cur.getDay()+6)%7]}, ${cur.getDate()} ${MONTHS[cur.getMonth()]} ${cur.getFullYear()}`);

  const n = days.length, todayS = iso(new Date());
  const tpl = `56px repeat(${n}, 1fr)`;
  let h = `<div class="tg"><div class="tg-head" style="grid-template-columns:${tpl}"><div class="wkbadge" title="Numer tygodnia (ISO)">${isWeek ? "T" + isoWeek(days[0]) : ""}</div>` +
    days.map(d => { const w = (d.getDay() + 6) % 7; return `<div class="${iso(d)===todayS?"today":""}${w >= 5 ? " wkd" : ""}"><span class="dn" data-goto="${iso(d)}"><span class="wd"><span class="dfull">${DOW_FULL[w]}</span><span class="dabbr">${DOW[w]}</span></span><span class="dd">${d.getDate()}</span></span></div>`; }).join("") + `</div>`;
  h += `<div class="allday-row" style="grid-template-columns:${tpl}"><div>cały dzień</div>` +
    days.map(d => `<div class="allday" data-date="${iso(d)}">${tasksOn(iso(d)).filter(t => !t.start).map(t => chipHTML(t, iso(d))).join("")}</div>`).join("") + `</div>`;
  h += `<div class="tg-body" id="tgb"><div class="tg-grid" style="grid-template-columns:${tpl}"><div class="hours">` +
    Array.from({length:24}, (_,i) => `<div>${i?pad(i)+":00":""}</div>`).join("") + `</div>`;
  for(const d of days){
    const ds = iso(d), timed = tasksOn(ds).filter(t => t.start);
    h += `<div class="col${ds===todayS?" today":""}" data-date="${ds}">` + layoutDay(timed).map(ev => {
      const t = ev.t, top = ev.s/60*HOUR, ht = Math.max(18,(ev.e-ev.s)/60*HOUR - 1);
      const w = 100/ev.n;
      return `<div class="ev p${t.priority} st-${t.status}" draggable="true" data-id="${t.id}" style="${colorStyle(t)}--pg:${t.progress}%;top:${top}px;height:${ht}px;left:calc(${ev.c*w}% + 1px);width:calc(${w}% - 3px)">` +
             `${gmk(t)}${stIcon(t)}${esc(t.title)}<small>${t.start}–${toHM(ev.e)}${namesOf(t).length ? " · " + esc(namesOf(t).join(", ")) : ""}</small>${xdelBtn(t)}<span class="rz" data-rz="${t.id}"></span></div>`;
    }).join("") + (ds===todayS ? `<div class="nowline" style="top:${(new Date().getHours()*60+new Date().getMinutes())/60*HOUR}px"></div>` : "") + `</div>`;
  }
  main.innerHTML = h + `</div></div></div>`;

  const body = document.getElementById("tgb");
  body.scrollTop = (window._tgScroll != null ? window._tgScroll : 7*HOUR);
  body.addEventListener("scroll", () => window._tgScroll = body.scrollTop);

  // upuszczanie na kolumnę godzinową
  main.querySelectorAll(".col").forEach(c => {
    c.addEventListener("dblclick", e => {
      if(e.target.closest(".ev")) return;
      const m = snap((e.clientY - c.getBoundingClientRect().top)/HOUR*60);
      openDialog(null, c.dataset.date, toHM(m));
    });
    c.addEventListener("dragover", e => { if(drag || ext(e)){ e.preventDefault(); c.classList.add("over"); } });
    c.addEventListener("dragleave", () => c.classList.remove("over"));
    c.addEventListener("drop", e => {
      e.preventDefault(); c.classList.remove("over");
      if(!drag){
        if(ext(e)) handleMailDrop(e.dataTransfer, c.dataset.date, toHM(snap((e.clientY - c.getBoundingClientRect().top)/HOUR*60)));
        return;
      }
      const t = byId(drag.id); if(!t) return;
      if(isMulti(t)){ shiftBy(t, daysBetween(drag.grab, c.dataset.date)); save(); render(); return; }   // wielodniowe zostaje całodniowe
      const top = e.clientY - c.getBoundingClientRect().top - drag.offY;
      const dur = t.start && t.end ? toMin(t.end) - toMin(t.start) : 60;
      const s = Math.max(0, Math.min(1440 - Math.max(dur,SNAP), snap(top/HOUR*60)));
      t.date = t.end_date = c.dataset.date; t.start = toHM(s); t.end = toHM(s + dur);
      save(); render();
    });
  });
  // upuszczanie na pasek "cały dzień"
  main.querySelectorAll(".allday").forEach(c => {
    c.addEventListener("dblclick", e => { if(!e.target.closest(".chip")) openDialog(null, c.dataset.date); });
    c.addEventListener("dragover", e => { if(drag || ext(e)){ e.preventDefault(); c.classList.add("over"); } });
    c.addEventListener("dragleave", () => c.classList.remove("over"));
    c.addEventListener("drop", e => {
      e.preventDefault(); c.classList.remove("over");
      if(!drag){ if(ext(e)) handleMailDrop(e.dataTransfer, c.dataset.date); return; }
      const t = byId(drag.id); if(!t) return;
      if(!isMulti(t)){ t.start = ""; t.end = ""; }
      shiftBy(t, daysBetween(drag.grab, c.dataset.date)); save(); render();
    });
  });
  bindChips(main);
  bindSpanHandles(main);
  main.querySelectorAll("[data-goto]").forEach(s => s.onclick = () => { cur = parse(s.dataset.goto); view = "day"; render(); });

  // zmiana długości (uchwyt na dole kafelka)
  main.querySelectorAll("[data-rz]").forEach(hd => {
    hd.addEventListener("mousedown", e => {
      e.preventDefault(); e.stopPropagation();
      const ev = hd.parentElement; ev.draggable = false;
      const t = byId(hd.dataset.rz), y0 = e.clientY, s = toMin(t.start);
      const e0 = t.end ? toMin(t.end) : s + 60;
      const move = m => {
        const end = Math.max(s + SNAP, Math.min(1440, snap(e0 + (m.clientY - y0)/HOUR*60)));
        ev.style.height = ((end - s)/60*HOUR - 1) + "px"; ev._end = end;
      };
      const up = () => {
        document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up);
        if(ev._end){ t.end = toHM(ev._end); save(); } render();
      };
      document.addEventListener("mousemove", move); document.addEventListener("mouseup", up);
    });
    hd.addEventListener("click", e => e.stopPropagation());
  });
}
const snap = m => Math.round(m/SNAP)*SNAP;
const byId = id => tasks.find(t => t.id === id);

/* ================= dialog ================= */
const dlg = document.getElementById("dlg");
let editing = null;
function dlgReadOnly(on){          // okno zadania w trybie tylko do odczytu: podgląd bez możliwości zmiany
  dlg.classList.toggle("ro", on);
  dlg.querySelectorAll("input, select, textarea").forEach(el => {
    if(el.type === "text" || el.tagName === "TEXTAREA") el.readOnly = on; else if(on) el.disabled = true;
  });
  if(!on) syncMulti();
}
function openDialog(id, date, start, pre){          // pre = {title, notes} — wstępnie wypełnione np. z maila
  if(roMode && !id) return;
  editing = id ? byId(id) : null;
  const preset = !editing ? presetPersons() : [];
  const d0 = date || iso(cur);
  const pd = (pre && pre.date) || d0, hasTime = pre && pre.date;       // termin z Outlooka: dokładnie jego dzień i godziny
  const ps = hasTime ? (pre.start || "") : (start || "");
  const t = editing || {title: (pre && pre.title) || "", date: pd, end_date: (pre && pre.end_date) || pd, start: ps, end: hasTime ? (pre.end || (ps ? toHM(toMin(ps)+60) : "")) : (start ? toHM(toMin(start)+60) : ""), priority:1, status:"pending", progress:0, notes: (pre && pre.notes) || "", assignees: preset, series: "", calendar: curCal};
  dlg.querySelectorAll("input:not([type=text]), select").forEach(el => { el.disabled = false; });      // po poprzednim podglądzie
  document.getElementById("dlgTitle").textContent = roMode ? "Zadanie (tylko do odczytu)" : editing ? "Edytuj zadanie" : "Nowe zadanie";
  fTitle.value = t.title; fDate.value = t.date; fDate2.value = isMulti(t) ? endOf(t) : ""; fPrio.value = t.priority;
  fStart.value = t.start; fEnd.value = t.end; fNotes.value = t.notes || "";
  draft = {status: t.status, progress: t.progress}; syncDraft();
  draftColor = t.color || ""; drawColors();
  draftCal = calOf(t); drawCalSeg();
  pickSel = new Set(t.assignees || []); updatePeopleBtn();
  syncMulti();
  // powtarzanie: dla nowego (lub jeszcze niecyklicznego) zadania wybór reguły, dla wystąpienia serii informacja
  const inSeries = !!(editing && t.series);
  recBlock.hidden = inSeries; seriesInfo.hidden = !inSeries;
  fRec.value = "none"; fRecN.value = 10; fRecUntil.value = ""; recOpts.hidden = true; fApplyNext.checked = false;
  if(inSeries){
    const all = tasks.filter(x => x.series === t.series).sort((a, b) => a.date.localeCompare(b.date));
    seriesText.textContent = `🔁 Zadanie cykliczne — to ${all.indexOf(t) + 1}. z ${all.length}.`;
  }
  document.getElementById("del").style.visibility = editing ? "visible" : "hidden";
  fNext.style.visibility = "visible";
  dlgReadOnly(roMode);
  dlg.showModal(); if(!roMode) fTitle.focus();
}
// wybór koloru zadania w oknie edycji: ↺ = domyślny (wg priorytetu), paleta, własny kolor
let draftColor = "", draftCal = "local";
function drawCalSeg(){ document.querySelectorAll("#fCalSeg .btn").forEach(b => b.classList.toggle("active", b.dataset.fcal === draftCal)); }
document.querySelectorAll("#fCalSeg .btn").forEach(b => b.onclick = () => { draftCal = b.dataset.fcal; drawCalSeg(); });
function drawColors(){
  const on = c => (c === draftColor ? " on" : "");
  fColors.innerHTML = `<button type="button" class="swatch def${on("")}" data-c="" title="Domyślny (wg priorytetu)">↺</button>` +
    PALETTE.map(c => `<button type="button" class="swatch${on(c)}" data-c="${c}" style="background:${c}" title="${c}"></button>`).join("") +
    `<input type="color" id="fColorCustom" value="${draftColor || "#3b6cf6"}" title="Własny kolor">`;
  fColors.querySelectorAll(".swatch").forEach(b => b.onclick = () => { draftColor = b.dataset.c; drawColors(); });
  fColors.querySelector("#fColorCustom").oninput = e => { draftColor = e.target.value.toLowerCase(); fColors.querySelectorAll(".swatch").forEach(s => s.classList.remove("on")); };
}
let draft = {status: "pending", progress: 0};
function syncDraft(){ fStatus.value = draft.status; fProg.value = draft.progress; fProgVal.textContent = draft.progress + "%"; }
fStatus.onchange = () => { applyStatus(draft, fStatus.value); syncDraft(); };
fProg.oninput = () => { applyProgress(draft, +fProg.value); syncDraft(); };

// zadanie wielodniowe jest całodniowe: godziny są wtedy nieaktywne
function syncMulti(){
  fDate2.min = fDate.value || "";
  const multi = !!(fDate2.value && fDate.value && fDate2.value > fDate.value);
  if(multi){ fStart.value = ""; fEnd.value = ""; }
  fStart.disabled = fEnd.disabled = multi;
  multiHint.hidden = !multi;
}
fDate.onchange = () => { if(fDate2.value && fDate2.value < fDate.value) fDate2.value = ""; syncMulti(); };
fDate2.onchange = syncMulti;
fRec.onchange = () => { recOpts.hidden = fRec.value === "none"; };

fNext.onclick = () => {      // przenieś na przyszły tydzień (zachowuje liczbę dni zadania)
  const ds = nextWeekDate(fDate.value || iso(cur));
  if(editing){ moveToDate(editing, ds); save(); dlg.close(); render(); note(""); return; }
  const delta = daysBetween(fDate.value || iso(cur), ds);
  fDate.value = ds;
  if(fDate2.value) fDate2.value = iso(addDays(parse(fDate2.value), delta));
  syncMulti();
};

/* ---- wybór osób: osobne, duże okno ---- */
let pickSel = new Set();
const pickdlg = document.getElementById("pickdlg");
function updatePeopleBtn(){
  const names = sortedPeople().filter(p => pickSel.has(p.id)).map(p => p.name);
  fPeopleBtn.textContent = names.length
    ? "👥 " + (names.length > 3 ? names.slice(0, 3).join(", ") + ` +${names.length - 3}` : names.join(", "))
    : "👥 Wybierz osoby…";
  fPeopleBtn.title = names.join("\n");
}
function drawPick(){
  const q = pkSearch.value.trim().toLowerCase();
  const list = sortedPeople().filter(p => !q || p.name.toLowerCase().includes(q));
  pkList.innerHTML = list.length ? list.map(p =>
    `<label><input type="checkbox" value="${esc(p.id)}"${pickSel.has(p.id) ? " checked" : ""}> ${esc(p.name)}</label>`).join("")
    : `<div class="empty">${people.length ? "Brak pasujących osób." : "Brak osób — dodaj poniżej."}</div>`;
  pkList.querySelectorAll("input").forEach(i => i.onchange = () => { i.checked ? pickSel.add(i.value) : pickSel.delete(i.value); updatePeopleBtn(); });
}
fPeopleBtn.onclick = () => { pkSearch.value = ""; pkNew.value = ""; drawPick(); pickdlg.showModal(); pkSearch.focus(); };
pkSearch.oninput = drawPick;
pkClear.onclick = () => { pickSel.clear(); drawPick(); updatePeopleBtn(); };
pkDone.onclick = () => pickdlg.close();
function addPerson(name){
  name = name.trim().slice(0, 100); if(!name) return null;
  const known = people.find(p => p.name.toLowerCase() === name.toLowerCase());
  if(known) return known;
  const p = {id: uid(), name}; people.push(p); return p;
}
pkAdd.onclick = () => {
  const p = addPerson(pkNew.value); if(!p) return;
  pickSel.add(p.id); pkNew.value = ""; pkSearch.value = ""; drawPick(); updatePeopleBtn(); save(); renderFilters();
};
pkNew.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); pkAdd.click(); } });

/* ---- powtarzanie: tworzymy kolejne zadania serii (każde można edytować osobno) ---- */
const addMonths = (s, n) => { const m = s.getMonth() + n, last = new Date(s.getFullYear(), m + 1, 0).getDate(); return new Date(s.getFullYear(), m, Math.min(s.getDate(), last)); };
function recurDates(start, kind, count, until){
  const s = parse(start), out = [start], max = Math.max(2, Math.min(+count || 10, 200));
  let d = new Date(s), i = 0;
  while(out.length < max && i < 4000){
    i++;
    if(kind === "daily") d = addDays(s, i);
    else if(kind === "workdays"){ do{ d = addDays(d, 1); }while(d.getDay() === 0 || d.getDay() === 6); }
    else if(kind === "weekly") d = addDays(s, 7 * i);
    else if(kind === "biweekly") d = addDays(s, 14 * i);
    else if(kind === "monthly") d = addMonths(s, i);
    else if(kind === "yearly") d = addMonths(s, 12 * i);
    else break;
    const ds = iso(d);
    if(until && ds > until) break;
    out.push(ds);
  }
  return out;
}
function makeSeries(first, kind, count, until){
  const sid = uid(); first.series = sid;
  const len = daysBetween(first.date, endOf(first)), copies = [];
  for(const ds of recurDates(first.date, kind, count, until).slice(1)){
    const c = Object.assign({}, first, {id: uid(), date: ds, end_date: iso(addDays(parse(ds), len)),
                                        status: "pending", progress: 0, assignees: [...first.assignees]});
    copies.push(c);
  }
  return copies;
}

form.addEventListener("submit", e => {
  if(roMode) return;
  if(e.submitter && e.submitter.value !== "save") return;
  const t = editing || {id: uid(), series: ""};
  const d1 = fDate.value, d2 = fDate2.value && fDate2.value > d1 ? fDate2.value : d1, multi = d2 > d1;
  t.title = fTitle.value.trim(); t.date = d1; t.end_date = d2; t.priority = +fPrio.value;
  t.start = multi ? "" : fStart.value; t.end = (multi || !fStart.value) ? "" : (fEnd.value || toHM(toMin(fStart.value)+60));
  if(t.end && toMin(t.end) <= toMin(t.start)) t.end = toHM(toMin(t.start)+SNAP);
  t.notes = fNotes.value; t.status = draft.status; t.progress = draft.progress; t.assignees = [...pickSel]; t.color = draftColor; t.calendar = draftCal;
  let extra = [];
  if(!t.series && fRec.value !== "none") extra = makeSeries(t, fRec.value, fRecN.value, fRecUntil.value);
  else if(editing && t.series && fApplyNext.checked){        // zmiany do kolejnych zadań serii (bez dat i statusu)
    tasks.filter(x => x.series === t.series && x !== t && x.date > t.date).forEach(x => {
      x.title = t.title; x.priority = t.priority; x.notes = t.notes; x.assignees = [...t.assignees]; x.color = t.color; x.calendar = t.calendar;
      if(!isMulti(x)){ x.start = t.start; x.end = t.end; }
    });
  }
  if(!editing) tasks.push(t);
  tasks.push(...extra);
  save(); render();
  if(extra.length) note(`Utworzono serię: ${extra.length + 1} zadań.`, true);
});

/* ---- usuwanie: dla serii pytamy, czy usunąć tylko to zadanie, czy także kolejne ---- */
function askDeleteSeries(later){
  delText.textContent = `To zadanie należy do serii cyklicznej. Kolejnych zadań w serii: ${later}.`;
  return new Promise(res => {
    let choice = null;
    const done = c => { choice = c; deldlg.close(); };
    delOne.onclick = () => done("one"); delFol.onclick = () => done("following"); delNo.onclick = () => done(null);
    deldlg.addEventListener("close", () => res(choice), {once: true});
    deldlg.showModal();
  });
}

/* ================= osoby ================= */
const pdlg = document.getElementById("pdlg");
function drawPeople(){
  pList.innerHTML = people.length ? sortedPeople().map(p => {
    const n = tasks.filter(t => (t.assignees||[]).includes(p.id)).length;
    return `<div class="prow" data-id="${esc(p.id)}"><input type="text" value="${esc(p.name)}" maxlength="100" aria-label="Nazwa osoby"><small>${n} zad.</small><button class="btn danger" type="button" data-del="${esc(p.id)}">Usuń</button></div>`;
  }).join("") : `<div class="empty">Brak osób.</div>`;
  pList.querySelectorAll(".prow input").forEach(inp => inp.addEventListener("change", () => {
    const p = people.find(x => x.id === inp.parentElement.dataset.id), v = inp.value.trim();
    if(p && v){ p.name = v; save(); render(); } else if(p) inp.value = p.name;
  }));
  pList.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
    const p = people.find(x => x.id === b.dataset.del); if(!p) return;
    if(!confirm(`Usunąć osobę „${p.name}”? Zostanie zdjęta ze wszystkich zadań.`)) return;
    people = people.filter(x => x !== p);
    tasks.forEach(t => { t.assignees = (t.assignees || []).filter(a => a !== p.id); });
    save(); drawPeople(); render();
  });
}
ppl.onclick = () => { pNew.value = ""; drawPeople(); pdlg.showModal(); pNew.focus(); };
pAdd.onclick = () => { if(addPerson(pNew.value)){ pNew.value = ""; save(); drawPeople(); render(); } };
pNew.addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); pAdd.click(); } });
pClose.onclick = () => pdlg.close();

/* ================= lista zadań pod kalendarzem ================= */
function periodRange(){
  if(view === "month") return [iso(new Date(cur.getFullYear(), cur.getMonth(), 1)), iso(new Date(cur.getFullYear(), cur.getMonth()+1, 0))];
  if(view === "week"){ const m = mondayOf(cur); return [iso(m), iso(addDays(m, 6))]; }
  return [iso(cur), iso(cur)];
}
const WD = ["nd","pon","wt","śr","czw","pt","sob"];
const fmtDate = ds => { const d = parse(ds); return `${WD[d.getDay()]}, ${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`; };
// krótki termin na liście: tylko dzień i data (bez godziny i dopisku „cały dzień”); dla zadań wielodniowych zakres
const fmtShort = t => {
  if(!isMulti(t)) return fmtDate(t.date);
  const a = parse(t.date), b = parse(endOf(t)), s = d => `${WD[d.getDay()]} ${pad(d.getDate())}.${pad(d.getMonth()+1)}`;
  return a.getFullYear() === b.getFullYear() ? `${s(a)} – ${s(b)}.${b.getFullYear()}` : `${fmtDate(t.date)} – ${fmtDate(endOf(t))}`;
};
// kolejność wykonania: data, potem godzina (zadania całodniowe najpierw), potem priorytet, potem tytuł
const byDue = (a,b) => a.date.localeCompare(b.date) || (a.start||"").localeCompare(b.start||"") || b.priority - a.priority || a.title.localeCompare(b.title);
function renderList(){
  const todayS = iso(new Date()), [from, to] = periodRange();
  let rows = visibleTasks();
  if(hideDone) rows = rows.filter(t => t.status !== "done");
  if(listScope === "today") rows = rows.filter(t => endOf(t) >= todayS);
  else if(listScope === "period") rows = rows.filter(t => t.date <= to && endOf(t) >= from);
  rows.sort(byDue);
  const el = document.getElementById("list");
  const prevScroll = (el.querySelector(".list-scroll") || {}).scrollTop || 0;      // zachowaj przewinięcie listy przy odświeżeniu
  let h = `<div class="list-head"><h2>Lista zadań (${rows.length})</h2>
    <label>Zakres <select id="lScope"><option value="all">Wszystkie</option><option value="today">Od dziś</option><option value="period">Widoczny okres</option></select></label>
    <label><input type="checkbox" id="lHide"> Ukryj zrobione</label></div>` + selBarHTML();
  if(!rows.length) h += `<div class="empty">Brak zadań do wyświetlenia.</div>`;
  else {
    h += `<div class="list-scroll"><table class="tasks"><colgroup><col class="c-sel"><col class="c-st"><col class="c-when"><col class="c-title"><col class="c-who"><col class="c-prio"><col class="c-prog"></colgroup><thead><tr><th class="selcell"><input type="checkbox" data-sel-all title="Zaznacz wszystkie"></th><th title="Status — prawy przycisk myszy zmienia status"></th><th>Termin</th><th>Zadanie</th><th>Osoby</th><th>Priorytet</th><th>Postęp</th></tr></thead><tbody>`;
    let prev = "";
    for(const t of rows){
      const done = t.status === "done";
      const cls = ["trow", t.date !== prev && prev ? "newday" : "", occursOn(t, todayS) ? "istoday" : "", endOf(t) < todayS && !done ? "late" : "", "st-" + t.status].join(" ");
      prev = t.date;
      const when = fmtDate(t.date) + (t.series ? " 🔁" : "");      // lista: tylko początek (zakres wielodniowy widać w kalendarzu)
      h += `<tr class="${cls}" data-id="${esc(t.id)}"${t.color ? ` style="--tc:${t.color}"` : ""}><td class="selcell"><input type="checkbox" data-sel-id="${esc(t.id)}"${sel.has(t.id) ? " checked" : ""}></td><td class="stcell" title="${STATUS[t.status].label}">${STATUS[t.status].icon}</td>` +
           `<td class="when">${when}</td><td class="tcell">${gmk(t)}<input class="tinp" type="text" maxlength="300" value="${esc(t.title)}" data-title="${esc(t.id)}" aria-label="Tytuł zadania — edytuj bezpośrednio"></td><td>${esc(namesOf(t).join(", "))}</td><td><span class="badge p${t.priority}">${["", "Niski", "Średni", "Wysoki"][t.priority]}</span></td>` +
           `<td><span class="pbar"><i style="width:${t.progress}%"></i></span> <small>${t.progress}%</small></td></tr>`;
    }
    h += `</tbody></table></div>`;
  }
  el.innerHTML = h;
  const ls = el.querySelector(".list-scroll"); if(ls) ls.scrollTop = prevScroll;
  bindSelBoxes(el); bindSelBar(el);
  lScope.value = listScope; lHide.checked = hideDone;
  lScope.onchange = () => { listScope = lScope.value; renderList(); };
  lHide.onchange = () => { hideDone = lHide.checked; renderList(); };
  el.querySelectorAll("tr.trow").forEach(r => r.addEventListener("click", e => { if(!e.target.closest(".tinp, .selcell")) openDialog(r.dataset.id); }));
  el.querySelectorAll(".tinp").forEach(inp => {          // edycja tytułu bezpośrednio w komórce
    const t = byId(inp.dataset.title);
    inp.addEventListener("keydown", e => {
      if(e.key === "Enter") inp.blur();
      else if(e.key === "Escape"){ inp.value = t.title; inp.blur(); }
      e.stopPropagation();
    });
    inp.addEventListener("change", () => {
      const v = inp.value.trim();
      if(!v){ inp.value = t.title; return; }
      if(v !== t.title){ t.title = v; inp.value = v; save(); renderCal(); }
    });
  });
}

/* ================= zaznaczanie wielu zadań (lista i ekran „Dziś”) ================= */
let sel = new Set();
const pruneSel = () => { for(const id of [...sel]) if(!byId(id)) sel.delete(id); };
const refreshSel = () => { if(daySummary()) renderCal(); else renderList(); updateMoveButtons(); };

function selBarHTML(){
  if(!sel.size) return "";
  const now = new Date(), nextMon = addDays(mondayOf(startOfToday()), 7);
  return `<div class="selbar"><b>Zaznaczono: ${sel.size}</b>` +
    `<details class="menu" id="selMove"><summary class="btn">${ic("calnext")}Przenieś <span class="caret">▾</span></summary><div class="menu-items"><div class="mgroup">` +
    `<button type="button" data-mv="today">${ic("calcheck")}<span>Na dziś</span></button>` +
    `<button type="button" data-mv="tomorrow">${ic("calnext")}<span>Na jutro</span><small>${fmtDate(iso(addDays(now, 1)))}</small></button>` +
    `<button type="button" data-mv="week">${ic("calnext")}<span>Za tydzień</span><small>${fmtDate(iso(addDays(now, 7)))}</small></button>` +
    `<button type="button" data-mv="monday">${ic("calnext")}<span>Na przyszły poniedziałek</span><small>${fmtDate(iso(nextMon))}</small></button>` +
    `<button type="button" data-mv="+1">${ic("move")}<span>Przesuń o 1 dzień</span></button><button type="button" data-mv="+7">${ic("move")}<span>Przesuń o 7 dni</span></button>` +
    `<div class="mv-pick"><input type="date" id="selDate" value="${iso(addDays(now, 1))}"><button type="button" class="btn" data-mv="pick">Przenieś</button></div>` +
    `</div></details>` +
    `<button type="button" class="btn" data-sel="done">${ic("check")}Zrobione</button>` +
    `<button type="button" class="btn danger" data-sel="del">${ic("trash")}Usuń</button>` +
    `<button type="button" class="btn" data-sel="clear">${ic("close")}Odznacz</button></div>`;
}

function moveSelected(kind){
  const rows = [...sel].map(byId).filter(Boolean); if(!rows.length) return;
  if(kind === "nextweek"){                              // poniedziałek przyszłego tygodnia (zachowuje długość zadań)
    rows.forEach(t => moveToDate(t, nextWeekDate(t.date)));
    sel.clear(); save(); render();
    note(`Przeniesiono na przyszły tydzień: ${rows.length} ${zadWord(rows.length)}.`, true);
    return;
  }
  const now = new Date();
  let target = null;
  if(kind === "today") target = iso(now);
  else if(kind === "tomorrow") target = iso(addDays(now, 1));
  else if(kind === "week") target = iso(addDays(now, 7));
  else if(kind === "monday") target = iso(addDays(mondayOf(startOfToday()), 7));
  else if(kind === "pick"){
    target = (document.getElementById("selDate") || {}).value || "";
    if(!/^\d{4}-\d{2}-\d{2}$/.test(target)){ alert("Wybierz datę, na którą przenieść zadania."); return; }
  }
  for(const t of rows){ if(target) moveToDate(t, target); else shiftBy(t, kind === "+1" ? 1 : 7); }   // zadania wielodniowe zachowują długość
  sel.clear(); save(); render();
  note(`Przeniesiono zadań: ${rows.length}.`, true);
}

function bindSelBar(root){
  root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => moveSelected(b.dataset.mv));
  root.querySelectorAll("[data-sel]").forEach(b => b.onclick = () => {
    const rows = [...sel].map(byId).filter(Boolean), kind = b.dataset.sel;
    if(kind === "clear"){ sel.clear(); refreshSel(); return; }
    if(!rows.length) return;
    if(kind === "done"){ rows.forEach(t => applyStatus(t, "done")); sel.clear(); save(); render(); note(`Oznaczono jako zrobione: ${rows.length}.`, true); }
    else if(kind === "del" && confirm(`Usunąć zaznaczone zadania (${rows.length})? Tej operacji nie można cofnąć.`)){
      const ids = new Set(rows.map(t => t.id)); tasks = tasks.filter(t => !ids.has(t.id)); sel.clear(); save(); render();
    }
  });
}

// pola wyboru w wierszach i „zaznacz wszystkie” w nagłówku tabeli
function bindSelBoxes(root){
  root.querySelectorAll("[data-sel-id]").forEach(c => {
    c.addEventListener("click", e => e.stopPropagation());
    c.addEventListener("change", () => { c.checked ? sel.add(c.dataset.selId) : sel.delete(c.dataset.selId); refreshSel(); });
  });
  root.querySelectorAll("[data-sel-all]").forEach(c => {
    const ids = [...c.closest("table, .tsec").querySelectorAll("[data-sel-id]")].map(x => x.dataset.selId);
    c.checked = ids.length > 0 && ids.every(id => sel.has(id));
    c.addEventListener("click", e => e.stopPropagation());
    c.addEventListener("change", () => { ids.forEach(id => c.checked ? sel.add(id) : sel.delete(id)); refreshSel(); });
  });
}
document.addEventListener("click", e => {          // zamknij rozwinięte menu przeniesienia po kliknięciu obok
  document.querySelectorAll("#selMove[open]").forEach(d => { if(!d.contains(e.target)) d.open = false; });
});

/* ================= ekran „Zadania na dziś”: zadania zaczynające się lub trwające dzisiaj ================= */
const daySummary = () => view === "day" && layout === "board";      // podsumowanie dnia = widok Dzień w trybie kafelków
const todaySort = (a, b) => (a.status === "done") - (b.status === "done") || (a.start || "").localeCompare(b.start || "") || b.priority - a.priority || a.title.localeCompare(b.title);

// zadania dnia jako kafelki (karty) w siatce
function todayCards(list, dayS){
  return `<div class="tgrid">${list.map(t => cardHTML(t, dayS, false, false, true)).join("")}</div>`;
}

/* ================= „Zadania na dziś” w trybie Godziny: sloty Cały dzień / 7–17 / po 17:00, zadania przypisuje się przeciąganiem ================= */
const DAY_START = 7, DAY_END = 17;                    // widoczne godziny; wcześniejsze i późniejsze trafiają do slotów „Przed” / „Po”
let dayMode = "hours";                                 // "sections" = Sekcje (rozpoczynają się / trwają), "hours" = Godziny
let hoursScrollPending = false;
const pad2 = n => String(n).padStart(2, "0");
function slotOf(t){                                    // do którego slotu należy zadanie
  if(isMulti(t) || !t.start) return "allday";
  const h = Math.floor(toMin(t.start) / 60);
  return h < DAY_START ? "before" : h >= DAY_END ? "after" : "h" + h;
}
function slotList(all){
  const hasBefore = all.some(t => slotOf(t) === "before");
  const slots = [{key: "allday", label: "Cały dzień", sub: "bez godziny", cls: "allday", start: ""}];
  if(hasBefore) slots.push({key: "before", label: `Przed ${DAY_START}:00`, sub: "wczesne", cls: "edge", start: "06:00"});
  for(let h = DAY_START; h < DAY_END; h++) slots.push({key: "h" + h, label: `${h}:00`, sub: `–${h + 1}:00`, cls: "", start: pad2(h) + ":00"});
  slots.push({key: "after", label: `Po ${DAY_END}:00`, sub: "wieczór", cls: "edge", start: pad2(DAY_END) + ":00"});
  return slots;
}
const isPhone = () => !!(window.matchMedia && matchMedia("(max-width:760px)").matches);
let HOUR_PX = 96; const SNAP_MIN = 15;                    // wysokość godziny w siatce i krok czasu przy przeciąganiu / rozciąganiu
function timelineHTML(all, dayS, isToday){
  HOUR_PX = isPhone() ? 64 : 96;
  const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes();
  const by = {};
  for(const t of all) (by[slotOf(t)] = by[slotOf(t)] || []).push(t);
  const row = (key, label, sub, cls, hintOn) => {
    const list = (by[key] || []).sort(todaySort);
    return `<div class="slot ${cls}" data-slot="${key}"><div class="slot-time"><b>${label}</b><small>${sub}</small></div>` +
      `<div class="slot-body">${list.map(t => cardHTML(t, dayS, false, false, true, true)).join("") || `<span class="slot-hint">upuść tu zadanie</span>`}` +
      `<button type="button" class="slot-add" data-addslot="${key}" title="Dodaj zadanie w tym slocie">＋</button></div></div>`;
  };
  let h = `<div class="timeline">`;
  h += row("allday", "Cały dzień", "bez godziny", "allday");
  if((by.before || []).length) h += row("before", `Przed ${DAY_START}:00`, "wczesne", "edge");
  // siatka godzin: karta ma wysokość proporcjonalną do czasu trwania, dolną krawędzią można ją rozciągnąć
  const timed = all.filter(t => /^h\d+$/.test(slotOf(t))), gridH = (DAY_END - DAY_START) * HOUR_PX;
  const labels = Array.from({length: DAY_END - DAY_START}, (_, i) => {
    const hr = DAY_START + i, cur = isToday && now.getHours() === hr;
    return `<div class="hl${cur ? " now" : ""}" style="height:${HOUR_PX}px"><b>${hr}:00</b>${cur ? "<small>teraz</small>" : ""}</div>`;
  }).join("");
  const evs = layoutDay(timed).map(ev => {
    const t = ev.t, top = (ev.s - DAY_START * 60) / 60 * HOUR_PX, w = 100 / ev.n;
    const endMin = t.end ? toMin(t.end) : ev.s + 60;
    const hgt = Math.max(54, Math.min((endMin - ev.s) / 60 * HOUR_PX, gridH - top) - 6);
    return `<div class="hevt" style="top:${top + 2}px;height:${hgt}px;left:calc(${ev.c * w}% + 3px);width:calc(${w}% - 8px)">` +
      cardHTML(t, dayS, false, hgt < 96, true, true) + `<span class="rzs" data-rzs="${esc(t.id)}" title="Przeciągnij, aby zmienić czas trwania"></span></div>`;
  }).join("");
  const nowLine = isToday && nowMin >= DAY_START * 60 && nowMin < DAY_END * 60
    ? `<div class="nowline2" style="top:${(nowMin - DAY_START * 60) / 60 * HOUR_PX}px"></div>` : "";
  h += `<div class="hgrid" style="--hp:${HOUR_PX}px"><div class="hlabels">${labels}</div><div class="hcol" style="height:${gridH}px">${evs}${nowLine}</div></div>`;
  h += row("after", `Po ${DAY_END}:00`, "wieczór", "edge");
  return h + `</div><div class="tl-help">Przeciągnij kartę na godzinę (krok ${SNAP_MIN} min) · przeciągnij dolną krawędź karty, aby wydłużyć lub skrócić zadanie · dwuklik w siatce = nowe zadanie</div>`;
}
function assignSlot(t, key, dayS){                     // przypisanie do slotów „Cały dzień” / „Przed” / „Po” (przeciągnięcie)
  if(key === "allday"){ t.start = ""; t.end = ""; }
  else{
    if(isMulti(t)){ note("Zadanie wielodniowe jest całodniowe — nie można przypisać mu godziny.", false); return; }
    const slot = slotList([t]).find(s => s.key === key); if(!slot) return;
    const dur = t.start && t.end ? Math.max(15, toMin(t.end) - toMin(t.start)) : 60;
    t.start = slot.start; t.end = toHM(Math.min(1439, toMin(slot.start) + dur));
  }
  save(); render();
}
function bindTimeline(main, dayS){
  main.querySelectorAll(".slot").forEach(s => {          // sloty: Cały dzień, Przed, Po
    s.addEventListener("dragover", e => { if(drag){ e.preventDefault(); s.classList.add("over"); } });
    s.addEventListener("dragleave", e => { if(!s.contains(e.relatedTarget)) s.classList.remove("over"); });
    s.addEventListener("drop", e => {
      e.preventDefault(); s.classList.remove("over");
      const t = drag && byId(drag.id); if(t) assignSlot(t, s.dataset.slot, dayS);
    });
  });
  main.querySelectorAll("[data-addslot]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    const slot = slotList([{start: "06:00", date: dayS, end_date: dayS}]).find(s => s.key === b.dataset.addslot);
    openDialog(null, dayS, slot ? slot.start : "");
  }));
  const col = main.querySelector(".hcol");
  if(col){
    const timeAt = y => Math.max(DAY_START * 60, Math.min(DAY_END * 60 - SNAP_MIN, DAY_START * 60 + Math.round(y / HOUR_PX * 60 / SNAP_MIN) * SNAP_MIN));
    col.addEventListener("dragover", e => { if(drag){ e.preventDefault(); col.classList.add("over"); } });
    col.addEventListener("dragleave", e => { if(!col.contains(e.relatedTarget)) col.classList.remove("over"); });
    col.addEventListener("drop", e => {                    // upuszczenie na godzinę: ustaw początek, zachowaj czas trwania
      e.preventDefault(); col.classList.remove("over");
      const t = drag && byId(drag.id); if(!t) return;
      if(isMulti(t)){ note("Zadanie wielodniowe jest całodniowe — nie można przypisać mu godziny.", false); return; }
      const s = timeAt(e.clientY - col.getBoundingClientRect().top - (drag.offY || 0));
      const dur = t.start && t.end ? Math.max(SNAP_MIN, toMin(t.end) - toMin(t.start)) : 60;
      t.start = toHM(s); t.end = toHM(Math.min(1439, s + dur));
      save(); render();
    });
    col.addEventListener("dblclick", e => {                // dwuklik w pustą siatkę: nowe zadanie o tej godzinie
      if(e.target.closest(".hevt")) return;
      openDialog(null, dayS, toHM(timeAt(e.clientY - col.getBoundingClientRect().top - 8)));
    });
  }
  main.querySelectorAll("[data-rzs]").forEach(hd => {      // rozciąganie dolną krawędzią karty
    hd.addEventListener("click", e => e.stopPropagation());
    hd.addEventListener("mousedown", e => {
      e.preventDefault(); e.stopPropagation();
      const t = byId(hd.dataset.rzs); if(!t) return;
      const box = hd.parentElement, card = box.querySelector(".card"); if(card) card.draggable = false;
      const y0 = e.clientY, s = toMin(t.start), e0 = t.end ? toMin(t.end) : s + 60, h0 = box.offsetHeight;
      let newEnd = e0;
      const move = m => {
        newEnd = Math.max(s + SNAP_MIN, Math.min(1439, Math.round((e0 + (m.clientY - y0) / HOUR_PX * 60) / SNAP_MIN) * SNAP_MIN));
        box.style.height = Math.max(54, h0 + (newEnd - e0) / 60 * HOUR_PX) + "px";
        box.dataset.endlabel = `${t.start}–${toHM(newEnd)}`;
      };
      const up = () => {
        document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up);
        if(newEnd !== e0){ t.end = toHM(newEnd); save(); }
        render();
      };
      document.addEventListener("mousemove", move); document.addEventListener("mouseup", up);
    });
  });
  if(hoursScrollPending){ hoursScrollPending = false; const n = main.querySelector(".hl.now"); if(n) n.scrollIntoView({block: "center"}); }
}

function renderDaySummary(main){          // podsumowanie wybranego dnia (domyślnie dziś): zadania zaczynające się lub trwające tego dnia
  const dayS = iso(cur), realToday = iso(new Date()), isToday = dayS === realToday, d = new Date(cur), when = isToday ? "dziś" : "tego dnia";
  setTitle(`${isToday ? "Dziś — " : ""}${WEEKDAYS[d.getDay()].toLowerCase()}, ${d.getDate()} ${MONTHS_GEN[d.getMonth()]} ${d.getFullYear()}`);
  const all = visibleTasks().filter(t => occursOn(t, dayS));
  const starting = all.filter(t => t.date === dayS).sort(todaySort);
  const ongoing = all.filter(t => t.date < dayS).sort(todaySort);
  const nDone = all.filter(t => t.status === "done").length, nProg = all.filter(t => t.status === "progress").length;
  const nPend = all.length - nDone - nProg;
  const overdue = visibleTasks().filter(t => t.status !== "done" && endOf(t) < realToday).length;
  const pct = all.length ? Math.round(all.reduce((s, t) => s + t.progress, 0) / all.length) : 0;
  let h = `<div class="today-screen">`;
  h += `<div class="tstats">` +
    `<div class="tstat"><span>Zadań ${isToday ? "na dziś" : "tego dnia"}</span><b>${all.length}</b></div>` +
    `<div class="tstat"><span>${STATUS.done.icon} Zrobione</span><b>${nDone}</b></div>` +
    `<div class="tstat"><span>${STATUS.progress.icon} W trakcie</span><b>${nProg}</b></div>` +
    `<div class="tstat"><span>${STATUS.pending.icon} Oczekujące</span><b>${nPend}</b></div>` +
    `<div class="tstat${overdue ? " warn" : ""}"><span>⚠ Zaległe</span><b>${overdue}</b>${overdue ? `<button class="blink" type="button" id="tdOverdue">Przenieś na dziś</button>` : ""}</div></div>`;
  h += `<div class="tprog"><div class="tprog-bar"><i style="width:${pct}%"></i></div><span>Postęp dnia: <b>${pct}%</b> (${nDone} z ${all.length} zrobionych)</span>` +
       `<div class="seg dmseg" id="dayModeSeg" title="Sposób pokazania zadań dnia"><button type="button" class="btn${dayMode === "sections" ? " active" : ""}" data-dm="sections">Sekcje</button><button type="button" class="btn${dayMode === "hours" ? " active" : ""}" data-dm="hours">Godziny</button></div>` +
       `<button class="btn primary" type="button" id="tdAdd">＋ Zadanie ${isToday ? "na dziś" : "na ten dzień"}</button></div>`;
  h += selBarHTML();
  if(dayMode === "hours") h += timelineHTML(all, dayS, isToday);
  else if(!all.length) h += `<div class="empty tbig">Brak zadań ${when} 🎉 Dodaj nowe przyciskiem „＋ Zadanie”.</div>`;
  else {
    h += `<section class="tsec"><h3>Rozpoczynają się ${when} <span class="bcount">${starting.length}</span>${starting.length ? ` <label class="tsec-all"><input type="checkbox" data-sel-all> Zaznacz wszystkie</label>` : ""}</h3>` +
         (starting.length ? todayCards(starting, dayS) : `<div class="empty">Żadne zadanie nie zaczyna się ${when}.</div>`) + `</section>`;
    h += `<section class="tsec"><h3>Trwają ${when} <span class="bcount">${ongoing.length}</span>${ongoing.length ? ` <label class="tsec-all"><input type="checkbox" data-sel-all> Zaznacz wszystkie</label>` : ""}</h3>` +
         (ongoing.length ? todayCards(ongoing, dayS) : `<div class="empty">Żadne wcześniej rozpoczęte zadanie nie trwa ${when}.</div>`) + `</section>`;
  }
  main.innerHTML = h + `</div>`;
  bindSelBoxes(main); bindSelBar(main);
  bindChips(main); bindChecks(main);                  // klik karty = edycja, kółko = zrobione, prawy przycisk = menu
  const add = main.querySelector("#tdAdd"); if(add) add.onclick = () => openDialog(null, dayS);
  const od = main.querySelector("#tdOverdue"); if(od) od.onclick = () => bulkMove("today");
  main.querySelectorAll("[data-dm]").forEach(b => b.onclick = () => {
    dayMode = b.dataset.dm; hoursScrollPending = dayMode === "hours"; saveDayMode(); render();
  });
  if(dayMode === "hours") bindTimeline(main, dayS);
}

/* ================= przenoszenie na przyszły tydzień / na dziś ================= */
const startOfToday = () => { const d = new Date(); d.setHours(0,0,0,0); return d; };
// „Na przyszły tydzień” = poniedziałek tygodnia następującego po tygodniu zadania (zaległe i z tego tygodnia: najbliższy poniedziałek)
function nextWeekDate(ds){
  const nextMon = addDays(mondayOf(startOfToday()), 7), following = addDays(mondayOf(parse(ds)), 7);
  return iso(following < nextMon ? nextMon : following);
}
const unfinished = () => visibleTasks().filter(t => t.status !== "done");
function bulkMove(kind){
  closeMenu2();
  const todayS = iso(new Date()), weekEnd = iso(addDays(mondayOf(startOfToday()), 6));
  const overdue = unfinished().filter(t => endOf(t) < todayS);
  const rows = kind === "next" ? unfinished().filter(t => endOf(t) <= weekEnd) : overdue;
  const scope = anyFilter() ? " (zgodnie z wybranymi filtrami)" : "";
  if(!rows.length){ alert(kind === "next" ? "Brak niezakończonych zadań z tego tygodnia lub zaległych do przeniesienia." : "Brak zaległych niezakończonych zadań do przeniesienia."); return; }
  const msg = kind === "today"
    ? `Przenieść ${rows.length} zaległych niezakończonych zadań na dziś${scope}?`
    : kind === "overdueNext" ? `Przenieść ${rows.length} zaległych niezakończonych zadań na przyszły tydzień${scope}?`
    : `Przenieść ${rows.length} niezakończonych zadań (zaległych i z tego tygodnia) na przyszły tydzień${scope}?`;
  if(!confirm(msg)) return;
  rows.forEach(t => moveToDate(t, kind === "today" ? todayS : nextWeekDate(t.date)));
  save(); render();
}
function closeMenu2(){ const m = document.getElementById("moveMenu"); if(m) m.open = false; }     // (menu zastąpione przyciskami w panelu)

/* ---- przyciski „Przenieś” w panelu: zaległe → dziś, zaznaczone → przyszły tydzień (z licznikami) ---- */
const zadWord = n => n === 1 ? "zadanie" : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14)) ? "zadania" : "zadań";
function updateMoveButtons(){
  if(typeof mvToday === "undefined" || !mvToday) return;
  const todayS = iso(new Date()), n = unfinished().filter(t => endOf(t) < todayS).length, k = sel.size;
  mvToday.disabled = n === 0;
  mvTodaySub.textContent = n ? `${n} ${zadWord(n)} do przeniesienia` : "brak zaległych zadań";
  mvSel.disabled = k === 0;
  mvSelSub.textContent = k ? `Zaznaczono: ${k} ${zadWord(k)}` : "najpierw zaznacz zadania";
}
mvToday.onclick = () => bulkMove("today");
mvSel.onclick = () => moveSelected("nextweek");

/* ================= menu prawego przycisku: status, postęp, przeniesienie ================= */
let ctxId = null;
const ctx = document.getElementById("ctx");
function hideCtx(){ ctx.hidden = true; ctxId = null; }
function showCtx(id, x, y){
  const t = byId(id); if(!t) return;
  ctxId = id;
  ctx.innerHTML =
    `<div class="ctx-icons">` + Object.keys(STATUS).map(s =>
      `<button type="button" data-s="${s}" class="${t.status === s ? "on" : ""}" title="${STATUS[s].label}"><span>${STATUS[s].icon}</span><small>${STATUS[s].label}</small></button>`).join("") + `</div>` +
    `<div class="ctx-prog"><label>Postęp: <b id="ctxPv">${t.progress}%</b></label><input type="range" id="ctxP" min="0" max="100" step="25" value="${t.progress}" list="progTicks"></div>` +
    `<div class="ctx-colors" title="Kolor zadania"><button type="button" class="swatch def${t.color ? "" : " on"}" data-cc="" title="Domyślny (wg priorytetu)">↺</button>` +
      PALETTE.map(c => `<button type="button" class="swatch${t.color === c ? " on" : ""}" data-cc="${c}" style="background:${c}" title="${c}"></button>`).join("") + `</div>` +
    `<hr><button type="button" class="ctx-item" data-act="next">${ic("calnext")}<span>Przenieś na przyszły tydzień</span></button>` +
    `<button type="button" class="ctx-item" data-act="cal">${ic(calOf(t) === "group" ? "user" : "users")}<span>${calOf(t) === "group" ? "Przenieś do kalendarza prywatnego" : "Przenieś do kalendarza grupowego"}</span></button>` +
    `<button type="button" class="ctx-item" data-act="edit">${ic("edit")}<span>Edytuj…</span></button>` +
    `<button type="button" class="ctx-item ctx-del" data-act="del">${ic("trash")}<span>Usuń zadanie</span></button>`;
  ctx.hidden = false;
  const r = ctx.getBoundingClientRect();
  ctx.style.left = Math.max(4, Math.min(x, innerWidth - r.width - 6)) + "px";
  ctx.style.top = Math.max(4, Math.min(y, innerHeight - r.height - 6)) + "px";
  ctx.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { applyStatus(t, b.dataset.s); save(); hideCtx(); render(); });
  ctx.querySelectorAll("[data-cc]").forEach(b => b.onclick = () => { t.color = b.dataset.cc; save(); hideCtx(); render(); });
  const p = ctx.querySelector("#ctxP");
  p.oninput = () => { ctx.querySelector("#ctxPv").textContent = p.value + "%"; };
  p.onchange = () => { applyProgress(t, +p.value); save(); hideCtx(); render(); };
  ctx.querySelector('[data-act="next"]').onclick = () => { moveToDate(t, nextWeekDate(t.date)); save(); hideCtx(); render(); };
  ctx.querySelector('[data-act="cal"]').onclick = () => { t.calendar = calOf(t) === "group" ? "local" : "group"; save(); hideCtx(); render(); };
  ctx.querySelector('[data-act="edit"]').onclick = () => { hideCtx(); openDialog(t.id); };
  ctx.querySelector('[data-act="del"]').onclick = async () => { hideCtx(); await deleteTask(t); render(); };
}
document.addEventListener("contextmenu", e => {
  const el = e.target.closest("[data-id]");
  if(!el || e.target.closest("dialog")){ if(!e.target.closest("#ctx")) hideCtx(); return; }
  e.preventDefault(); showCtx(el.dataset.id, e.clientX, e.clientY);
});
document.addEventListener("mousedown", e => { if(!ctx.hidden && !e.target.closest("#ctx")) hideCtx(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") hideCtx(); });
window.addEventListener("blur", hideCtx);
document.addEventListener("scroll", hideCtx, true);

/* ================= dymek z opisem zadania po najechaniu ================= */
const tipEl = document.getElementById("tip");
let tipTimer = null, tipFor = null, mouseX = 0, mouseY = 0;
function hideTip(){ clearTimeout(tipTimer); tipTimer = null; tipFor = null; if(tipEl) tipEl.hidden = true; }
function tipHTML(t){
  const when = isMulti(t) ? `${fmtDate(t.date)} – ${fmtDate(endOf(t))}` : fmtDate(t.date) + (t.start ? ` · ${t.start}${t.end ? "–" + t.end : ""}` : "");
  const names = namesOf(t), notes = (t.notes || "").trim();
  const meta = [`📅 ${esc(when)}`, `${STATUS[t.status].icon} ${STATUS[t.status].label}${t.progress ? ` · ${t.progress}%` : ""}`,
                names.length ? `👥 ${esc(names.join(", "))}` : "", t.series ? "🔁 Zadanie cykliczne" : "", calOf(t) === "group" ? GROUP_ICO + " Kalendarz grupowy" : ""].filter(Boolean);
  return `<div class="tip-title">${esc(t.title)}</div><div class="tip-meta">${meta.join("<br>")}</div>` +
         (notes ? `<div class="tip-notes">${esc(notes.length > 700 ? notes.slice(0, 700) + "…" : notes)}</div>` : `<div class="tip-none">Brak opisu</div>`);
}
function showTip(t){
  if(!tipEl || !byId(t.id)) return;
  tipEl.style.setProperty("--tc", t.color || `var(--p${t.priority})`);
  tipEl.innerHTML = tipHTML(t); tipEl.hidden = false;
  const r = tipEl.getBoundingClientRect();
  let x = mouseX + 16, y = mouseY + 18;
  if(x + r.width > innerWidth - 8) x = Math.max(8, mouseX - r.width - 12);          // brak miejsca z prawej: po lewej od kursora
  if(y + r.height > innerHeight - 8) y = Math.max(8, mouseY - r.height - 12);       // brak miejsca na dole: nad kursorem
  tipEl.style.left = x + "px"; tipEl.style.top = y + "px";
}
document.addEventListener("mousemove", e => { mouseX = e.clientX; mouseY = e.clientY; });
document.addEventListener("mouseover", e => {
  if(drag || !ctx.hidden || e.target.closest("dialog") || e.target.closest("#tip")) return;
  const el = e.target.closest("[data-id]");
  if(!el || el === tipFor) return;
  const t = byId(el.dataset.id); if(!t) return;
  hideTip(); tipFor = el;
  tipTimer = setTimeout(() => { if(tipFor === el && el.isConnected) showTip(t); }, 350);
});
document.addEventListener("mouseout", e => {
  const el = e.target.closest("[data-id]");
  if(el && el === tipFor && !el.contains(e.relatedTarget)) hideTip();
});
for(const ev of ["mousedown", "dragstart", "contextmenu", "keydown", "wheel", "blur"]) window.addEventListener(ev, hideTip, true);
// usuwanie zadania (dla serii pyta, czy usunąć tylko to, czy także kolejne); zwraca true, gdy usunięto
async function deleteTask(t){
  const later = t.series ? tasks.filter(x => x.series === t.series && x !== t && x.date > t.date).length : 0;
  if(later){
    const choice = await askDeleteSeries(later);
    if(!choice) return false;
    tasks = tasks.filter(x => x !== t && !(choice === "following" && x.series === t.series && x.date > t.date));
  } else {
    if(!confirm(`Usunąć zadanie „${t.title}”?`)) return false;
    tasks = tasks.filter(x => x !== t);
  }
  save();
  return true;
}
document.getElementById("del").onclick = async () => {
  if(editing && await deleteTask(editing)){ dlg.close(); render(); }
};

/* ================= nawigacja ================= */
function shift(dir){
  monthTop = null;
  if(view === "month") cur = new Date(cur.getFullYear(), cur.getMonth() + dir, 1);
  else cur = addDays(cur, dir * (view === "week" ? 7 : 1));
  render();
}
prev.onclick = () => shift(-1); next.onclick = () => shift(1);
today.onclick = () => { monthTop = null; cur = new Date(); cur.setHours(0,0,0,0); render(); };
add.onclick = () => openDialog(null, iso(cur));
document.querySelectorAll("#views .btn").forEach(b => b.onclick = () => { monthTop = null; view = b.dataset.v; render(); });
todayBtn.onclick = () => { view = "day"; layout = "board"; cur = startOfToday(); render(); };      // skrót: dzisiejsze podsumowanie w widoku Dzień
document.querySelectorAll("#layoutSeg .btn").forEach(b => b.onclick = () => { layout = b.dataset.l; render(); });
document.querySelectorAll("#themeSeg .btn").forEach(b => b.onclick = () => { theme = b.dataset.t; applyTheme(); saveTheme(); });
/* ================= strona „Jak używać” ================= */
const helpPage = document.getElementById("helpPage"), helpBtn = document.getElementById("helpBtn");
const helping = () => document.body.classList.contains("helping");
function openHelp(){ if(!helpPage) return; document.body.classList.add("helping"); helpPage.hidden = false; helpBtn.classList.add("active"); hideTip(); const b = document.getElementById("helpBody"); if(b) b.scrollTop = 0; }
function closeHelp(){ if(!helpPage) return; document.body.classList.remove("helping"); helpPage.hidden = true; helpBtn.classList.remove("active"); }
if(helpPage){
  helpBtn.hidden = false;
  helpBtn.onclick = () => helping() ? closeHelp() : openHelp();
  document.getElementById("helpClose").onclick = closeHelp;
  helpPage.querySelectorAll('.hnav a[href^="#"]').forEach(a => a.onclick = e => {
    e.preventDefault(); const t = document.getElementById(a.getAttribute("href").slice(1)); if(t) t.scrollIntoView({behavior: "smooth", block: "start"});
  });
  document.getElementById("side").addEventListener("click", e => { const b = e.target.closest("button, summary"); if(b && b !== helpBtn && helping()) closeHelp(); }, true);
  document.addEventListener("keydown", e => { if(e.key === "Escape" && helping() && !dlg.open) closeHelp(); });
}
document.addEventListener("keydown", e => {
  if(helping() || dlg.open || pdlg.open || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if(e.key === "ArrowLeft") shift(-1); else if(e.key === "ArrowRight") shift(1);
  else if(e.key === "m") { monthTop = null; view="month"; render(); } else if(e.key === "w") { view="week"; render(); } else if(e.key === "d") { view="day"; render(); }
});


/* ================= eksport / import ================= */
const closeMenu = () => { if(pathdlg.open) pathdlg.close(); if(filesdlg.open) filesdlg.close(); };
dataBtn.onclick = () => { showFile(); showGroup(); showLocal(); if(!filesdlg.open) filesdlg.showModal(); };
filesClose.onclick = closeMenu;
filesdlg.addEventListener("click", e => { if(e.target === filesdlg) closeMenu(); });       // kliknięcie w tło zamyka okno
const CAL_NAME = {local: "prywatnego", group: "grupowego"};
async function doExport(cal){            // kopia zapasowa JSON (w aplikacji: jeden kalendarz)
  closeMenu();
  try{
    if(DESKTOP){
      const name = await api().export_json(currentData(), cal || "local");
      if(name) note("Wyeksportowano: " + name, true);
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(currentData(), null, 2)], {type:"application/json"}));
    a.download = `tasklist-${iso(new Date())}.json`; a.click(); URL.revokeObjectURL(a.href);
  }catch(e){ note("Eksport nie powiódł się: " + errText(e)); }
}
function applyImported(r, cal){          // wynik import_json / import_xlsx: zastępuje zadania wskazanego kalendarza
  const d = normalize({people: r.people, tasks: r.tasks});
  const mine = tasks.filter(t => calOf(t) === cal).length;
  if(!confirm(`Zaimportować ${r.count} zadań z „${r.name}” do kalendarza ${CAL_NAME[cal]}? Obecne zadania tego kalendarza (${mine}) zostaną zastąpione.`)) return;
  tasks = d.tasks; people = d.people; clearFilters(); save(); render(); note("Zaimportowano: " + r.name, true);
}
async function importCal(kind, cal){
  closeMenu();
  try{
    await flush();
    const r = kind === "xlsx" ? await api().import_xlsx(currentData(), cal) : await api().import_json(currentData(), cal);
    if(r) applyImported(r, cal);
  }catch(e){ note("Import nie powiódł się: " + errText(e)); }
}
async function exportXlsxCal(cal){
  closeMenu();
  try{ await flush(); const n = await api().export_xlsx(currentData(), cal); if(n) note("Wyeksportowano: " + n, true); }
  catch(e){ note("Eksport nie powiódł się: " + errText(e)); }
}
function applyImport(raw){
  const d = normalize(raw);
  if(confirm(`Zaimportować ${d.tasks.length} zadań i ${d.people.length} osób? Obecne dane zostaną zastąpione.`)){
    tasks = d.tasks; people = d.people; clearFilters(); save(); render(); note("");
  }
}
async function doImport(){
  closeMenu();
  if(!DESKTOP){ file.click(); return; }
  importCal("json", "local");
}
exp.onclick = () => doExport("local"); imp.onclick = doImport;
gexp.onclick = () => doExport("group"); gimp.onclick = () => importCal("json", "group");
gxlsExp.onclick = () => exportXlsxCal("group"); gxlsImp.onclick = () => importCal("xlsx", "group");

/* ---- plik grupowy (JSON na dysku sieciowym): połącz / utwórz / zapisz / odśwież / odłącz ---- */
function setFromGroup(r, keep){ tasks = r.tasks.map(fixTask); people = r.people; groupInfo = r.group; if(!keep) clearFilters(); render(); showGroup(); }
async function groupOpen(){
  closeMenu();
  try{
    await flush();
    const r = await api().group_open(); if(!r) return;
    const mine = tasks.filter(t => calOf(t) === "group").length;
    if(!confirm(`Połączyć kalendarz grupowy z plikiem „${r.name}” (${r.count} zadań)? Obecne zadania grupowe w programie (${mine}) zostaną zastąpione zadaniami z pliku. Zadania prywatne nie są zmieniane.`)) return;
    setFromGroup(await api().group_accept(r.token, currentData())); note("Połączono z plikiem grupowym: " + r.name, true);
  }catch(e){ note("Nie połączono z plikiem grupowym: " + errText(e)); }
}
async function groupNew(){
  closeMenu();
  try{
    await flush();
    const g = await api().group_create(currentData()); if(!g) return;
    groupInfo = g; showGroup(); note("Utworzono plik grupowy: " + g.name + " (zawiera tylko zadania grupowe).", true);
  }catch(e){ note("Nie utworzono pliku grupowego: " + errText(e)); }
}
const quoted = list => list.slice(0, 3).map(x => "„" + x + "”").join(", ") + (list.length > 3 ? "…" : "");
function reportText(r){                              // raport scalania z Pythona: co zmienili inni
  if(!r) return "";
  return [r.added.length ? `dodano ${r.added.length}: ${quoted(r.added)}` : "",
          r.changed.length ? `zmieniono ${r.changed.length}: ${quoted(r.changed)}` : "",
          r.removed ? `usunięto ${r.removed}` : "",
          r.conflicts.length ? `konflikt przy: ${quoted(r.conflicts)} (zostawiono Twoją wersję)` : ""].filter(Boolean).join("; ");
}
async function groupSync(auto){                      // zapis i odświeżanie to to samo: scalenie zmian obu stron i zapis wyniku
  closeMenu();
  if(!groupInfo){ if(!auto) note("Kalendarz grupowy nie jest połączony z plikiem — użyj Pliki → Kalendarz grupowy."); return; }
  if(groupBusy) return;
  groupBusy = true;
  try{
    await flush();
    const r = await api().group_sync(currentData());
    setFromGroup(r, true); groupWarned = false;
    const what = reportText(r.report);
    if(auto){ if(what){ note("Zmiany w kalendarzu grupowym — " + what + ".", true); beep(); } }
    else note("Zapisano w pliku grupowym: " + r.group.name + (what ? " · zmiany innych: " + what : ""), true);
  }catch(e){
    if(auto){ if(groupInfo){ groupInfo.offline = true; showGroup(); } }
    else note("Synchronizacja z plikiem grupowym nie powiodła się: " + errText(e));
  }finally{ groupBusy = false; }
}
const groupSave = () => groupSync(false), groupRefresh = () => groupSync(false);
async function groupOff(){
  closeMenu();
  if(!confirm("Odłączyć plik grupowy? Zadania grupowe zostaną w programie (jako kopia), ale przestaną być zapisywane do pliku.")) return;
  try{ await api().group_disconnect(); groupInfo = null; showGroup(); note("Odłączono plik grupowy.", true); }
  catch(e){ note("Nie udało się odłączyć: " + errText(e)); }
}
/* ---- plik prywatny w chmurze (JSON, np. w OneDrive): ten sam kalendarz prywatny na wielu urządzeniach jednego użytkownika ---- */
function setFromLocal(r){ tasks = r.tasks.map(fixTask); people = r.people; localInfo = r.local_json; render(); showLocal(); }
async function localOpen(){
  closeMenu();
  try{
    await flush();
    const r = await api().local_open(); if(!r) return;
    const mine = tasks.filter(t => calOf(t) === "local").length;
    if(!confirm(`Połączyć kalendarz prywatny z plikiem „${r.name}” (${r.count} zadań)? Obecne zadania prywatne w programie (${mine}) zostaną zastąpione zadaniami z pliku. Zadania grupowe nie są zmieniane.`)) return;
    setFromLocal(await api().local_accept(r.token, currentData())); note("Połączono z plikiem prywatnym w chmurze: " + r.name, true);
  }catch(e){ note("Nie połączono z plikiem prywatnym: " + errText(e)); }
}
async function localNew(){
  closeMenu();
  try{
    await flush();
    const g = await api().local_create(currentData()); if(!g) return;
    localInfo = g; showLocal(); note("Utworzono plik prywatny w chmurze: " + g.name + " (zawiera tylko zadania prywatne).", true);
  }catch(e){ note("Nie utworzono pliku prywatnego: " + errText(e)); }
}
async function localSync(auto){
  if(!localInfo || groupBusy) return;
  groupBusy = true;
  try{
    await flush();
    const r = await api().local_sync(currentData());
    setFromLocal(r);
    const what = reportText(r.report);
    if(auto){ if(what){ note("Zmiany w kalendarzu prywatnym (inne urządzenie) — " + what + ".", true); beep(); } }
    else note("Zapisano w pliku prywatnym: " + r.local_json.name + (what ? " · zmiany z innego urządzenia: " + what : ""), true);
  }catch(e){
    if(auto){ if(localInfo){ localInfo.offline = true; showLocal(); } }
    else note("Synchronizacja z plikiem prywatnym nie powiodła się: " + errText(e));
  }finally{ groupBusy = false; }
}
async function localOff(){
  closeMenu();
  if(!confirm("Odłączyć plik prywatny w chmurze? Zadania prywatne zostaną w programie, ale przestaną być zapisywane do pliku.")) return;
  try{ await api().local_disconnect(); localInfo = null; showLocal(); note("Odłączono plik prywatny w chmurze.", true); }
  catch(e){ note("Nie udało się odłączyć: " + errText(e)); }
}
/* ---- okno wyboru lokalizacji pliku kalendarza (Prywatny / Grupowy): kliknięcie w ścieżkę w oknie „Pliki” ---- */
let pathCal = "local";
function openPathDlg(cal){
  pathCal = cal;
  const info = cal === "group" ? groupInfo : localInfo, name = cal === "group" ? "Grupowy" : "Prywatny";
  pdTitle.textContent = "Plik kalendarza: " + name;
  pdCur.textContent = info ? info.path : "nie wybrano"; pdCur.classList.toggle("none", !info);
  pdHint.textContent = cal === "group"
    ? "Plik wspólny dla zespołu (np. na dysku sieciowym). Zawiera tylko zadania grupowe. Wybrana lokalizacja jest zapamiętana."
    : "Plik tylko dla Ciebie, na wielu urządzeniach (np. w folderze OneDrive). Zawiera tylko zadania prywatne. Wybrana lokalizacja jest zapamiętana.";
  pdSave.hidden = !info; pdOff.hidden = !info;
  if(!pathdlg.open) pathdlg.showModal();
}
pathLocal.onclick = () => openPathDlg("local"); pathGroup.onclick = () => openPathDlg("group");
pdOpen.onclick = () => pathCal === "group" ? groupOpen() : localOpen();
pdNew.onclick = () => pathCal === "group" ? groupNew() : localNew();
pdSave.onclick = () => { closeMenu(); pathCal === "group" ? groupSync(false) : localSync(false); };
pdOff.onclick = () => pathCal === "group" ? groupOff() : localOff();
pdClose.onclick = () => pathdlg.close();
pathdlg.addEventListener("click", e => { if(e.target === pathdlg) pathdlg.close(); });
xlsExpL.onclick = () => exportXlsxCal("local"); xlsImpL.onclick = () => importCal("xlsx", "local");

/* ================= zadanie z maila: przeciągnij wiadomość z Outlooka (lub .msg/.eml) na kalendarz ================= */
function ext(e){                    // czy przeciągany jest obiekt z zewnątrz (plik / tekst), a nie zadanie z kalendarza
  if(drag || !e.dataTransfer) return false;
  const t = [...(e.dataTransfer.types || [])];
  return t.includes("Files") || t.includes("text/plain") || t.includes("text/uri-list") || t.includes("text/html");
}
const toB64 = f => new Promise((ok, fail) => {
  const fr = new FileReader();
  fr.onload = () => ok(String(fr.result).split(",")[1] || "");
  fr.onerror = () => fail(new Error("Nie udało się odczytać przeciągniętego pliku."));
  fr.readAsDataURL(f);
});
/* termin z Outlooka upuszczony na inny dzień, niż ma w kalendarzu: pytamy, którą datę ustawić (Esc / Anuluj = nie twórz zadania) */
function askChoice(text, options){                       // options: [{key, label}] — pierwszy przycisk jest zalecany; zwraca key albo null
  return new Promise(res => {
    const dlgEl = document.getElementById("datedlg"), first = document.getElementById("datePrimary"), second = document.getElementById("dateSecond");
    document.getElementById("dateText").textContent = text;
    first.textContent = options[0].label; second.textContent = options[1].label;
    let choice = null;
    const done = c => { choice = c; dlgEl.close(); };
    first.onclick = () => done(options[0].key); second.onclick = () => done(options[1].key); document.getElementById("dateNo").onclick = () => done(null);
    dlgEl.addEventListener("close", () => res(choice), {once: true});
    dlgEl.showModal();
  });
}
const apptWhen = m => m.start ? ` o ${m.start}${m.end ? "–" + m.end : ""}` : " (cały dzień)";
async function mailToDialog(mail, date, start, dropped){
  if(mail.kind === "appointment"){                      // termin z kalendarza Outlooka: zachowaj jego dzień i godziny
    if(mail.items && mail.items.length > 1){ addAppointments(mail.items); return; }
    const occ = mail.recurring && mail.occurrences && mail.occurrences.length ? mail.occurrences : null;      // dni wystąpień serii (jeśli program odczytał cykl)
    const nearest = ref => occ.reduce((b, x) => Math.abs(daysBetween(ref, x)) < Math.abs(daysBetween(ref, b)) ? x : b, occ[0]);
    let d = mail.date, how = "";
    if(occ){
      if(dropped){
        if(occ.includes(dropped)){ d = dropped; how = "wystąpienie serii w dniu upuszczenia"; }                // trafiłeś w dzień, w którym termin faktycznie występuje
        else {
          const near = nearest(dropped);
          const choice = await askChoice(`Termin cykliczny „${mail.subject}”${apptWhen(mail)} nie występuje w dniu ${fmtDate(dropped)}. Najbliższe wystąpienie serii to ${fmtDate(near)}. Którą datę ustawić w zadaniu?`,
            [{key: "near", label: `Najbliższe wystąpienie: ${fmtDate(near)}`}, {key: "drop", label: `Dzień upuszczenia: ${fmtDate(dropped)}`}]);
          if(!choice){ note("Anulowano tworzenie zadania z terminu.", true); return; }
          d = choice === "drop" ? dropped : near; how = choice === "drop" ? "dzień upuszczenia" : "najbliższe wystąpienie serii";
        }
      } else {
        const today = iso(new Date()); d = occ.find(x => x >= today) || nearest(today); how = "najbliższe nadchodzące wystąpienie serii";    // upuszczono poza dniem: bierzemy nadchodzące wystąpienie
      }
    } else if(dropped && dropped !== mail.date){
      const outlook = `Data z Outlooka: ${fmtDate(mail.date)}`, drop = `Dzień upuszczenia: ${fmtDate(dropped)}`;
      const choice = await askChoice(mail.recurring
        ? `Termin cykliczny „${mail.subject}”${apptWhen(mail)}. Outlook przekazuje serię z datą pierwszego wystąpienia (${fmtDate(mail.date)}), a upuściłeś go na ${fmtDate(dropped)}. Którą datę ustawić w zadaniu?`
        : `Termin „${mail.subject}”${apptWhen(mail)} jest w Outlooku w dniu ${fmtDate(mail.date)}, a upuściłeś go na ${fmtDate(dropped)}. Którą datę ustawić w zadaniu?`,
        mail.recurring ? [{key: "drop", label: drop}, {key: "outlook", label: outlook}] : [{key: "outlook", label: outlook}, {key: "drop", label: drop}]);
      if(!choice){ note("Anulowano tworzenie zadania z terminu.", true); return; }
      if(choice === "drop"){ d = dropped; how = "dzień upuszczenia"; }
    }
    const span = daysBetween(mail.date, mail.end_date || mail.date);
    openDialog(null, d, null, {title: mail.subject, notes: mail.notes, date: d, end_date: iso(addDays(parse(d), span)), start: mail.start, end: mail.end});
    note("Termin z Outlooka — ustawiono godziny z kalendarza i datę: " + (how || "z Outlooka") + "." +
      (mail.recurring && !occ && d === mail.date ? " To termin cykliczny: data to pierwsze wystąpienie serii — sprawdź ją." : "") + " Zapisz zadanie.", true);
    return;
  }
  openDialog(null, date || iso(new Date()), start, {title: mail.subject, notes: mail.notes});
  note("Zadanie z wiadomości — ustaw termin, osoby i zapisz.", true);
}
function addAppointments(items){                        // plik .ics z wieloma terminami: dodaj wszystkie po potwierdzeniu
  if(!confirm(`W pliku jest ${items.length} terminów. Dodać je jako zadania w dniach i godzinach z kalendarza (do kalendarza: ${curCal === "group" ? "grupowego" : "prywatnego"})?`)) return;
  for(const m of items) tasks.push({id: uid(), title: m.subject, date: m.date, end_date: m.end_date || m.date, start: m.start || "", end: m.end || "", priority: 1,
    status: "pending", progress: 0, notes: m.notes || "", assignees: [], series: "", color: "", calendar: curCal});
  save(); render(); note(`Dodano ${items.length} zadań z kalendarza.`, true);
}
async function handleMailDrop(dt, date, start, onCell){      // onCell === false: upuszczono poza dniem kalendarza
  if(dlg.open || pdlg.open) return;
  try{
    const f = [...(dt.files || [])].find(x => /\.(msg|eml|ics)$/i.test(x.name));
    if(f){
      if(!DESKTOP) throw new Error("Wczytywanie plików .msg i .eml działa w aplikacji okienkowej (TaskListAK.exe).");
      if(f.size > 25 * 1024 * 1024) throw new Error("Wiadomość jest zbyt duża (limit 25 MB).");
      note("Wczytywanie wiadomości…", true);
      await mailToDialog(await api().parse_mail(f.name, await toB64(f)), date, start, onCell === false ? null : date);
      return;
    }
    if(dt.files && dt.files.length) throw new Error("Przeciągnij wiadomość lub termin z Outlooka albo plik .msg / .eml / .ics.");
    // brak pliku (np. Outlook w przeglądarce): użyj przeciągniętego tekstu — pierwsza linia jako tytuł
    const text = (dt.getData("text/plain") || dt.getData("Text") || dt.getData("text/uri-list") || "").trim();
    if(!text) throw new Error("Z przeciągniętego elementu nie udało się odczytać wiadomości. Zapisz mail jako .msg lub .eml i przeciągnij plik albo użyj Dane → Utwórz zadanie z maila.");
    const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    mailToDialog({subject: lines[0].slice(0, 300), notes: lines.length > 1 ? text.slice(0, 4000) : (/^https?:/i.test(text) ? "Link: " + text : "")}, date, start);
  }catch(e){ note("Nie utworzono zadania z maila: " + errText(e)); }
}
async function openMailFile(){
  closeMenu();
  try{ const mail = await api().open_mail(); if(mail) mailToDialog(mail); }
  catch(e){ note("Nie utworzono zadania z maila: " + errText(e)); }
}
mailOpen.onclick = openMailFile;
// upuszczenie poza dniem kalendarza: zadanie na dziś; blokada otwierania upuszczonego pliku przez okno
document.addEventListener("dragover", e => { if(ext(e)){ e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
document.addEventListener("drop", e => {
  if(e.defaultPrevented || !ext(e)) return;
  e.preventDefault(); handleMailDrop(e.dataTransfer, iso(new Date()), undefined, false);
});

/* ---- plik Excela: otwarcie (zapamiętywane i wczytywane przy starcie), zapis, zapis jako ---- */
async function openXlsx(){
  closeMenu();
  try{
    const r = await api().open_xlsx(); if(!r) return;
    const d = normalize(r.data);
    const warn = fileInfo && fileInfo.dirty ? `\n\nUwaga: plik ${fileInfo.name} ma niezapisane zmiany, które zostaną utracone.` : "";
    if(!confirm(`Otworzyć „${r.name}” (${d.tasks.length} zadań, ${d.people.length} osób)? Obecne zadania kalendarza prywatnego zostaną zastąpione (kalendarz grupowy nie jest zmieniany). Program zapamięta ten plik i wczyta go przy następnym uruchomieniu.${warn}`)) return;
    await flush();                                  // nie pozwól, by starszy zapis nadpisał nowy plik
    const acc = await api().accept_xlsx(r.token);
    fileInfo = {name: acc.name, path: acc.path, dirty: acc.dirty};
    const nd = normalize({people: acc.people, tasks: acc.tasks});
    tasks = nd.tasks; people = nd.people; clearFilters();
    render(); showFile(); note("Otwarto: " + r.name, true);
  }catch(e){ note("Nie otwarto pliku: " + errText(e)); }
}
async function saveXlsx(asNew){
  closeMenu();
  try{
    await flush();
    const f = await api().save_xlsx(currentData(), !!asNew);
    if(f){ fileInfo = f; showFile(); note("Zapisano w pliku: " + f.name, true); }
  }catch(e){ note("Zapis do Excela nie powiódł się: " + errText(e)); }
}

/* ---- zapis automatyczny: po każdej zmianie (z krótkim opóźnieniem) i co 30 s, gdy coś czeka na zapis ---- */
let syncTimer = null, syncing = false, syncNote = false;
function scheduleSync(ms){
  if(!DESKTOP || !started || !(fileInfo || groupInfo || localInfo)) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(autoSync, ms || 1500);
}
async function autoSync(){
  clearTimeout(syncTimer);
  if(!DESKTOP || !started || readOnly || !(fileInfo || groupInfo || localInfo)) return null;
  if(syncing || groupBusy){ scheduleSync(2000); return null; }
  syncing = true; const my = rev;
  try{
    await flush();
    const r = await api().sync_files(currentData());
    if(fileInfo) fileInfo = r.file || fileInfo;
    if(groupInfo) groupInfo = r.group || groupInfo;
    if(localInfo) localInfo = r.local_json || localInfo;
    syncErr = {file: (r.errors && r.errors.file) || "", group: (r.errors && r.errors.group) || "", local: (r.errors && r.errors.local) || ""};
    const g = r.local_result || r.group_result, what = [r.group_result, r.local_result].map(x => x ? reportText(x.report) : "").filter(Boolean).join("; ");
    if(what){                                          // przy zapisie scalono zmiany innych osób
      if(rev === my && !dlg.open && !pdlg.open && !drag){ tasks = g.tasks.map(fixTask); people = g.people; render(); }
      else scheduleSync(3000);                         // użytkownik właśnie edytuje: pobierz zmiany później
      note("Zmiany w kalendarzach z plików — " + what + ".", true); beep(); syncNote = false;
    }
    const err = syncErr.file || syncErr.group || syncErr.local;
    if(err){ note(err); syncNote = true; }
    else if(syncNote){ note(""); syncNote = false; }
    showFile(); showGroup(); showLocal();
    return r;
  }catch(e){ note("Zapis automatyczny nie powiódł się: " + errText(e)); syncNote = true; return null; }
  finally{ syncing = false; }
}
setInterval(() => { if((fileInfo && fileInfo.dirty) || (groupInfo && groupInfo.dirty) || (localInfo && localInfo.dirty) || syncErr.file || syncErr.group || syncErr.local) autoSync(); }, 30000);
async function saveCurrent(){                       // Ctrl+S: zapisz teraz (bez połączonych plików: wskaż plik Excela)
  if(!fileInfo && !groupInfo && !localInfo){ await flush(); note("Zapisano.", true); return; }
  const r = await autoSync();
  if(r && !syncErr.file && !syncErr.group && !syncErr.local) note("Zapisano.", true);
}

/* ---- kto zmienił zadania grupowe: sprawdzanie pliku co 30 s i po powrocie do okna ---- */
let groupBusy = false, groupWarned = false;
async function checkGroup(){
  if(!DESKTOP || !groupInfo || !started || groupBusy || readOnly || dlg.open || pdlg.open || drag) return;
  try{
    const c = await api().group_check();
    if(!groupInfo) return;
    groupInfo.offline = !!c.offline;
    if(c.changed) await groupSync(true);                 // ktoś zapisał plik: scal jego zmiany z moimi
    else showGroup();
  }catch(e){ if(groupInfo){ groupInfo.offline = true; showGroup(); } }
}
async function checkLocal(){                         // inne urządzenie (np. telefon) zmieniło plik w chmurze: scal
  if(!DESKTOP || !localInfo || !started || groupBusy || readOnly || dlg.open || pdlg.open || drag) return;
  try{
    const c = await api().local_check();
    if(!localInfo) return;
    localInfo.offline = !!c.offline;
    if(c.changed) await localSync(true);
  }catch(e){ if(localInfo){ localInfo.offline = true; } }
}
setInterval(checkGroup, 30000); setInterval(checkLocal, 30000);
window.addEventListener("focus", () => { setTimeout(checkGroup, 500); setTimeout(checkLocal, 900); });
document.addEventListener("keydown", e => {
  if((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s"){ e.preventDefault(); if(DESKTOP && started) saveCurrent(); }
});
file.onchange = async () => {
  try{ applyImport(JSON.parse(await file.files[0].text())); }
  catch(e){ alert("Nieprawidłowy plik JSON."); }
  file.value = "";
};

/* ================= aktualizacje (tylko w aplikacji) ================= */
let installing = false, updateChecked = false;
function setUpdate(msg, canInstall){ updStatus.textContent = msg; install.hidden = !canInstall; }
chk.onclick = async () => {
  chk.disabled = true; setUpdate("Sprawdzanie aktualizacji…", false);
  try{
    const r = await api().check_updates();
    if(r.status === "available"){ setUpdate(`Dostępna wersja ${r.latest} (masz ${r.current}).`, true); }
    else if(r.status === "pending"){ setUpdate(`Wersja ${r.latest} jest w trakcie publikacji. Spróbuj za kilka minut.`, false); }
    else if(r.status === "current"){ setUpdate("Masz najnowszą wersję.", false); }
    else if(r.status === "unavailable"){ setUpdate("Brak opublikowanych wydań.", false); }
    else setUpdate(r.message || "Nie udało się sprawdzić aktualizacji.", false);
  }catch(e){ setUpdate("Nie udało się sprawdzić aktualizacji. " + errText(e), false); }
  finally{ chk.disabled = false; }
};
install.onclick = async () => {
  if(installing) return;
  if(!confirm("Pobrać aktualizację i ponownie uruchomić program? Twoje zadania są zapisane osobno i nie zostaną zmienione.")) return;
  installing = true; install.disabled = chk.disabled = true;
  try{
    await flush();
    setUpdate("Pobieranie i sprawdzanie aktualizacji…", false);
    await api().prepare_update();
    setUpdate("Aktualizacja gotowa. Program uruchomi się ponownie.", false);
    await api().install_update();
  }catch(e){ setUpdate("Nie zainstalowano aktualizacji: " + errText(e), false); }
  finally{ installing = false; install.disabled = chk.disabled = false; }
};
function initUpdates(){
  if(!DESKTOP) return;
  document.getElementById("updatebox").hidden = false;
  document.querySelectorAll(".deskonly").forEach(e => { e.hidden = false; });
  api().get_version().then(v => { ver.textContent = "v" + v; }).catch(() => {});
  if(!updateChecked){ updateChecked = true; setTimeout(() => chk.click(), 2500); }
}

/* ================= start ================= */
function seed(){
  const t = iso(new Date()), a = {id:uid(), name:"Nowak Anna"}, b = {id:uid(), name:"Kowalski Jan"};
  return {people: [a, b], tasks: [
    {id:uid(), title:"Przykład: spotkanie zespołu", date:t, start:"10:00", end:"11:00", priority:2, status:"progress", progress:50, notes:"", assignees:[a.id, b.id]},
    {id:uid(), title:"Przykład: zadanie na cały dzień", date:t, start:"", end:"", priority:1, status:"pending", progress:0, notes:"", assignees:[]},
    {id:uid(), title:"Przykład: termin oddania raportu", date:iso(addDays(new Date(),2)), start:"15:30", end:"16:30", priority:3, status:"pending", progress:0, notes:"", assignees:[a.id]}
  ]};
}
async function boot(){
  if(started) return; started = true;
  try{
    if(DESKTOP){
      const r = await api().load_state();
      view = (r.prefs && r.prefs.view) || "month";
      layout = (r.prefs && r.prefs.layout) === "grid" ? "grid" : "board"; savedLayout = layout;
      theme = (r.prefs && r.prefs.theme) || ""; applyTheme();
      showList = !(r.prefs && r.prefs.show_list === false);
      dayMode = (r.prefs && r.prefs.day_mode) === "sections" ? "sections" : "hours";                  // domyślnie godziny
      collapsedSecs = new Set((r.prefs && r.prefs.collapsed) || []); applyCollapsed();
      reminders = !(r.prefs && r.prefs.reminders === false); notified = new Set((r.prefs && r.prefs.notified) || []); updateRemBtn();
      curCal = (r.prefs && r.prefs.cal) === "group" ? "group" : "local"; calOnly = !!(r.prefs && r.prefs.cal_only);
      showDone = !(r.prefs && r.prefs.show_done === false);
      showOver = !(r.prefs && r.prefs.show_overdue === false);
      readOnly = !!r.readonly;                       // nie nadpisuj pliku, którego nie da się odczytać
      const d = r.tasks ? normalize({people: r.people, tasks: r.tasks}) : (readOnly ? {people: [], tasks: []} : seed());
      tasks = d.tasks; people = d.people;
      if(r.tasks === null && !readOnly) save();
      note(r.warning || "");
      dataPath = r.data_path || "";
      if(r.file){ try{ await api().xlsx_disconnect(); note("Plik Excela nie jest już zapisywany automatycznie — Excel służy teraz tylko do eksportu i importu (Pliki).", true); }catch(e){} }
      fileInfo = null; showFile();
      groupInfo = r.group || null; showGroup();
      localInfo = r.local_json || null; showLocal();
    } else {
      let d = null;
      try{ d = normalize(JSON.parse(localStorage.getItem(KEY))); }catch(e){}
      try{ view = localStorage.getItem(KEY + "_view") || "month"; }catch(e){}
      try{ layout = localStorage.getItem(KEY + "_layout") === "grid" ? "grid" : "board"; savedLayout = layout; }catch(e){}
      try{ theme = localStorage.getItem(KEY + "_theme") || ""; }catch(e){} applyTheme();
      try{ reminders = localStorage.getItem(KEY + "_rem") !== "0"; }catch(e){} updateRemBtn();
      try{ showList = localStorage.getItem(KEY + "_list") !== "0"; }catch(e){}
      try{ showDone = localStorage.getItem(KEY + "_done") !== "0"; }catch(e){}
      try{ showOver = localStorage.getItem(KEY + "_over") !== "0"; }catch(e){}
      try{ const c = localStorage.getItem(KEY + "_cal") || ""; curCal = c.startsWith("group") ? "group" : "local"; calOnly = c.endsWith("|only"); }catch(e){}
      try{ dayMode = localStorage.getItem(KEY + "_daymode") === "sections" ? "sections" : "hours"; }catch(e){}
      try{ collapsedSecs = new Set(JSON.parse(localStorage.getItem(KEY + "_collapsed") || "[]")); }catch(e){} applyCollapsed();
      try{ setReadOnly(localStorage.getItem(KEY + "_ro") === "1"); }catch(e){}
      if(!d || !d.tasks.length) d = roMode ? {people: [], tasks: []} : seed();      // w trybie tylko do odczytu bez przykładowych zadań
      tasks = d.tasks; people = d.people; if(!roMode) save();
    }
  }catch(e){ readOnly = true; note("Nie udało się wczytać zadań: " + errText(e)); }
  render(); initUpdates(); scheduleSync(3000);
}
if(DESKTOP){ if(api()) boot(); else window.addEventListener("pywebviewready", boot); } else boot();
setInterval(() => { if(started && view !== "month" && !dlg.open && !drag) render(); }, 5*60*1000);

/* ikona kosza w rogu zadania (kafelek, karta, pasek): usuwa zadanie; przechwytywane przed kliknięciem w sam element */
document.addEventListener("click", async e => {
  const b = e.target.closest(".xdel"); if(!b) return;
  e.stopPropagation(); e.preventDefault(); hideTip();
  const t = byId(b.dataset.del); if(!t) return;
  if(await deleteTask(t)) render();
}, true);

/* ================= przypomnienia: okienko, gdy nadejdzie godzina zadania ================= */
const remBox = document.getElementById("remBox"), remCards = new Map();
const remKey = t => `${t.id}|${t.date}|${t.start}`;
function updateRemBtn(){
  remBtn.innerHTML = ic(reminders ? "bell" : "bellOff") + (remBtn.dataset.label ? `<span>Przypomnienia: ${reminders ? "włączone" : "wyłączone"}</span>` : "");
  remBtn.classList.toggle("off", !reminders);
  remBtn.title = reminders ? "Przypomnienia włączone: okienko pojawi się o godzinie zadania (kliknij, aby wyłączyć)" : "Przypomnienia wyłączone (kliknij, aby włączyć)";
}
function persistNotified(){
  const today = iso(new Date());
  for(const k of [...notified]) if(k.split("|")[1] !== today) notified.delete(k);      // tylko dzisiejsze
  if(DESKTOP && api()) api().set_notified([...notified].slice(-300)).catch(() => {});
}
function beep(){                                   // krótki sygnał dźwiękowy (bez plików dźwiękowych)
  try{
    const C = window.AudioContext || window.webkitAudioContext; if(!C) return;
    const ctxA = new C(), o = ctxA.createOscillator(), g = ctxA.createGain(), t0 = ctxA.currentTime;
    o.type = "sine"; o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.7);
    o.connect(g); g.connect(ctxA.destination); o.start(t0); o.stop(t0 + 0.75);
    setTimeout(() => ctxA.close(), 1000);
  }catch(e){}
}
let remTop = false;                                // okno programu jest „zawsze na wierzchu”, dopóki widać przypomnienie
function syncRemTop(){                             // po zamknięciu ostatniego przypomnienia zdejmij znacznik „na wierzchu”
  if(!remCards.size && remTop){ remTop = false; if(DESKTOP && api()) api().attention(false).catch(() => {}); }
}
function syncRemPopover(){                         // popover = warstwa nad oknami dialogowymi
  syncRemTop();
  if(!remBox.showPopover) return;
  let open = false; try{ open = remBox.matches(":popover-open"); }catch(e){}
  try{ if(remCards.size && !open) remBox.showPopover(); else if(!remCards.size && open) remBox.hidePopover(); }catch(e){}
}
function closeReminder(key){ const el = remCards.get(key); if(el) el.remove(); remCards.delete(key); syncRemPopover(); }
function showReminder(t){
  const key = remKey(t); if(remCards.has(key)) return;
  const names = namesOf(t), note = ((t.notes || "").split(String.fromCharCode(10)).find(l => l.trim()) || "").trim();
  const el = document.createElement("div");
  el.className = `remcard p${t.priority}`; el.setAttribute("style", colorStyle(t)); el.setAttribute("role", "alert");
  el.innerHTML = `<div class="rem-head">${ic("bell")}<b>Przypomnienie</b><button type="button" class="rem-x" data-ra="close" title="Zamknij" aria-label="Zamknij">${ic("close")}</button></div>` +
    `<div class="rem-title">${esc(t.title)}</div>` +
    `<div class="rem-meta">🕒 ${t.start}${t.end ? "–" + t.end : ""} · ${fmtDate(t.date)}${names.length ? `<br>👥 ${esc(names.join(", "))}` : ""}</div>` +
    (note ? `<div class="rem-note">${esc(note.slice(0, 160))}</div>` : "") +
    `<div class="rem-actions"><button type="button" class="btn primary" data-ra="open">${ic("edit")}Otwórz</button>` +
    `<button type="button" class="btn" data-ra="done">${ic("check")}Zrobione</button>` +
    `<button type="button" class="btn" data-ra="snooze">${ic("clock")}Za 10 min</button></div>`;
  el.querySelectorAll("[data-ra]").forEach(b => b.onclick = () => {
    const act = b.dataset.ra;
    closeReminder(key);
    if(act === "open") openDialog(t.id);
    else if(act === "done"){ applyStatus(t, "done"); save(); render(); }
    else if(act === "snooze"){
      snoozed.set(key, Date.now() + 10 * 60 * 1000);
      setTimeout(checkReminders, 10 * 60 * 1000 + 500);   // niezależny zegar: nie polegaj tylko na cyklicznym sprawdzaniu (bywa wstrzymywane przy zminimalizowanym oknie)
    }
  });
  remBox.appendChild(el); remCards.set(key, el); syncRemPopover();
  if(!DESKTOP) beep();                              // w programie dźwięk gra natywnie (attention); WebAudio tylko w przeglądarce
  remTop = true; if(DESKTOP && api()) api().attention(true).catch(() => {});      // okno nad wszystkimi oknami w systemie
}
setInterval(() => {                                 // dopóki przypomnienie jest otwarte, sygnał co 10 s
  if(!remCards.size) return;
  if(DESKTOP){ if(api() && api().alert_sound) api().alert_sound().catch(() => {}); }
  else beep();
}, 10000);
function checkReminders(){
  if(!started) return;
  const now = new Date(), todayS = iso(now), nowMin = now.getHours() * 60 + now.getMinutes();
  for(const [key, el] of [...remCards]){            // zamknij karty zadań usuniętych, zrobionych lub przesuniętych
    const t = tasks.find(x => remKey(x) === key);
    if(!t || t.status === "done") closeReminder(key);
  }
  if(!reminders) return;
  for(const t of tasks){
    if(!t.start || t.status === "done" || t.date !== todayS) continue;
    const key = remKey(t), due = snoozed.get(key);
    if(due){ if(Date.now() >= due){ snoozed.delete(key); showReminder(t); } continue; }   // odłożone: wraca po upływie czasu, niezależnie od okna godzin zadania
    if(notified.has(key)) continue;
    const s = toMin(t.start), e = t.end ? toMin(t.end) : s + 15;      // okno: od godziny rozpoczęcia do końca zadania (bez godziny końca: 15 min)
    if(nowMin >= s && nowMin <= e){ notified.add(key); persistNotified(); showReminder(t); }
  }
}
remBtn.onclick = () => {
  reminders = !reminders; updateRemBtn();
  if(DESKTOP){ if(api()) api().set_reminders(reminders).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_rem", reminders ? "1" : "0"); }catch(e){} }
  note(reminders ? "Przypomnienia włączone." : "Przypomnienia wyłączone.", true);
  if(reminders) checkReminders();
};
setInterval(checkReminders, 15000);
setTimeout(checkReminders, 2500);
window.addEventListener("focus", checkReminders);
document.addEventListener("visibilitychange", () => { if(!document.hidden) checkReminders(); });

/* ================= pokaż / ukryj listę zadań pod kalendarzem (miesiąc, tydzień) ================= */
function updateListBtn(){
  const b = document.getElementById("listBtn"); if(!b) return;
  const inactive = daySummary();                      // w „Zadania na dziś” lista nie jest używana
  b.innerHTML = ic(showList ? "eyeOff" : "eye") + `<span>${showList ? "Ukryj listę zadań" : "Pokaż listę zadań"}</span>`;
  b.disabled = inactive;
  b.title = inactive ? "W widoku „Zadania na dziś” lista jest zawsze ukryta" : (showList ? "Ukryj listę zadań pod kalendarzem" : "Pokaż listę zadań pod kalendarzem");
}
document.getElementById("listBtn").onclick = () => {
  showList = !showList;
  if(DESKTOP){ if(api()) api().set_show_list(showList).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_list", showList ? "1" : "0"); }catch(e){} }
  render();
};

/* ================= numery tygodni (ISO 8601) ================= */
function isoWeek(d){
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);                                   // czwartek tego tygodnia wyznacza rok
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return Math.ceil(((t - y0) / 864e5 + 1) / 7);
}

/* ================= kółko myszy nad kalendarzem przewija daty (miesiąc → miesiąc, tydzień → tydzień) ================= */
let wheelAcc = 0, wheelLock = 0, wheelIdle = null, innerScrollAt = 0;
const calArea = document.getElementById("cal");
calArea.addEventListener("scroll", () => { innerScrollAt = Date.now(); }, true);
calArea.addEventListener("wheel", e => {
  if(e.ctrlKey || e.shiftKey || daySummary() || (view !== "month" && view !== "week")) return;
  // jeśli pod kursorem jest przewijana zawartość (godziny w tygodniu, wysokie kolumny), najpierw przewijaj ją
  for(let el = e.target; el && el !== document.body; el = el.parentElement){
    const oy = getComputedStyle(el).overflowY;
    if((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1){
      const canDown = el.scrollTop + el.clientHeight < el.scrollHeight - 1, canUp = el.scrollTop > 0;
      if((e.deltaY > 0 && canDown) || (e.deltaY < 0 && canUp)) return;                 // zwykłe przewijanie
      if(Date.now() - innerScrollAt < 500){ e.preventDefault(); return; }              // tuż po dojechaniu do brzegu nie zmieniaj dat
      break;
    }
    if(el === calArea) break;
  }
  e.preventDefault();
  clearTimeout(wheelIdle); wheelAcc += e.deltaY; wheelIdle = setTimeout(() => { wheelAcc = 0; }, 220);
  const month = view === "month", need = month ? 40 : 50, lock = month ? 130 : 420;     // miesiąc: drobniejszy krok (tydzień), szybsze powtarzanie
  if(Date.now() < wheelLock || Math.abs(wheelAcc) < need) return;                      // próg i blokada: jeden krok na ruch kółka
  const dir = wheelAcc > 0 ? 1 : -1; wheelAcc = 0; wheelLock = Date.now() + lock;
  if(month) scrollMonthWeeks(dir); else shift(dir);                                    // w dół = późniejsze daty
}, {passive: false});
function scrollMonthWeeks(dir){                       // płynne przewijanie widoku miesiąca co tydzień
  const start = monthTop ? new Date(monthTop) : mondayOf(new Date(cur.getFullYear(), cur.getMonth(), 1));
  monthTop = addDays(start, 7 * dir);
  cur = addDays(monthTop, 17); cur.setHours(0, 0, 0, 0);
  render();
}

function saveDayMode(){                               // zapamiętaj tryb podsumowania dnia (Sekcje / Godziny)
  if(DESKTOP){ if(api()) api().set_day_mode(dayMode).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_daymode", dayMode); }catch(e){} }
}

/* ================= zwijane sekcje panelu: Filtry i Konfiguracja (stan zapamiętywany) ================= */
let collapsedSecs = new Set();
function applyCollapsed(){
  document.querySelectorAll("#side .sidesec[data-sec]").forEach(s => {
    const c = collapsedSecs.has(s.dataset.sec), h = s.querySelector(".sechead");
    s.classList.toggle("collapsed", c);
    if(h){ h.setAttribute("role", "button"); h.setAttribute("tabindex", "0"); h.setAttribute("aria-expanded", String(!c)); h.title = c ? "Rozwiń sekcję" : "Zwiń sekcję"; }
  });
}
function saveCollapsed(){
  const list = [...collapsedSecs];
  if(DESKTOP){ if(api()) api().set_collapsed(list).catch(() => {}); }
  else { try{ localStorage.setItem(KEY + "_collapsed", JSON.stringify(list)); }catch(e){} }
}
function toggleSection(head){
  const key = head.parentElement.dataset.sec;
  collapsedSecs.has(key) ? collapsedSecs.delete(key) : collapsedSecs.add(key);
  applyCollapsed(); saveCollapsed();
}
document.getElementById("side").addEventListener("click", e => {
  const head = e.target.closest(".sidesec[data-sec] > .sechead");
  if(head && !e.target.closest(".linkbtn")) toggleSection(head);
});
document.getElementById("side").addEventListener("keydown", e => {
  const head = e.target.closest(".sidesec[data-sec] > .sechead");
  if(head && e.target === head && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); toggleSection(head); }
});

/* ---- telefon: wysuwane menu boczne ---- */
document.getElementById("navBtn").onclick = e => { e.stopPropagation(); document.body.classList.toggle("navopen"); };
document.addEventListener("click", e => {
  if(!document.body.classList.contains("navopen") || e.target.closest("#navBtn")) return;
  if(!e.target.closest("#side") || e.target.closest("#side button")) setTimeout(() => document.body.classList.remove("navopen"), 0);
});
