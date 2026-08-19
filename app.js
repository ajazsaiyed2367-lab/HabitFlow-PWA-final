const DB_NAME="HabitFlowDB", DB_VERSION=1;
let db, habits=[], logs=[];
let deferredInstallPrompt=null;

const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
const dateKey=d=>{const x=new Date(d); return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
const today=dateKey(new Date());

function openDB(){
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open(DB_NAME,DB_VERSION);
    r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains("habits"))d.createObjectStore("habits",{keyPath:"id"});if(!d.objectStoreNames.contains("logs"))d.createObjectStore("logs",{keyPath:"id"})};
    r.onsuccess=()=>{db=r.result;resolve(db)};r.onerror=()=>reject(r.error);
  });
}
function tx(store,mode="readonly"){return db.transaction(store,mode).objectStore(store)}
function getAll(store){return new Promise((res,rej)=>{const r=tx(store).getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
function put(store,v){return new Promise((res,rej)=>{const r=tx(store,"readwrite").put(v);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
function del(store,id){return new Promise((res,rej)=>{const r=tx(store,"readwrite").delete(id);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}

async function refresh(){habits=await getAll("habits");logs=await getAll("logs");render()}
function completed(hid,d=today){return logs.some(l=>l.habitId===hid&&l.date===d&&l.done)}
function logId(hid,d){return `${hid}_${d}`}
async function toggleHabit(hid){
  const existing=logs.find(l=>l.id===logId(hid,today));
  if(existing) await put("logs",{...existing,done:!existing.done});
  else await put("logs",{id:logId(hid,today),habitId:hid,date:today,done:true});
  await refresh();
}
function streak(hid){
  let n=0; const d=new Date();
  while(completed(hid,dateKey(d))){n++;d.setDate(d.getDate()-1)}
  return n;
}
function bestStreak(hid){
  const days=new Set(logs.filter(l=>l.habitId===hid&&l.done).map(l=>l.date));
  let best=0;
  for(const day of days){const prev=new Date(day+"T12:00:00");prev.setDate(prev.getDate()-1);if(days.has(dateKey(prev)))continue;let n=0,d=new Date(day+"T12:00:00");while(days.has(dateKey(d))){n++;d.setDate(d.getDate()+1)}best=Math.max(best,n)}
  return best;
}
function render(){
  $("#todayLabel").textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",month:"long",day:"numeric"}).format(new Date());
  const done=habits.filter(h=>completed(h.id)).length, pct=habits.length?Math.round(done/habits.length*100):0;
  $("#completionPill").textContent=`${pct}%`;
  $("#stats").innerHTML=`<div class="stat"><strong>${done}/${habits.length}</strong><span>Completed today</span></div><div class="stat"><strong>${Math.max(0,...habits.map(h=>streak(h.id)))}</strong><span>Best current streak</span></div><div class="stat"><strong>${logs.filter(l=>l.done).length}</strong><span>Total check-ins</span></div>`;
  $("#habitList").innerHTML=habits.length?habits.map(h=>`<article class="habit-card ${completed(h.id)?"done":""}" style="--habit-color:${h.color}">
    <button class="check" data-toggle="${h.id}" aria-label="Mark ${h.name} complete">${completed(h.id)?"✓":""}</button>
    <div><h3>${escapeHTML(h.name)}</h3><div class="habit-meta">${escapeHTML(h.category)} · ${streak(h.id)} day streak${h.description?" · "+escapeHTML(h.description):""}</div></div>
    <div class="habit-actions"><button class="mini-btn" data-edit="${h.id}" aria-label="Edit">✎</button><button class="mini-btn" data-delete="${h.id}" aria-label="Archive">⋯</button></div>
  </article>`).join(""):`<div class="empty"><strong>No habits yet</strong>Create your first habit and start your flow today.</div>`;
  renderHeatmap(); renderInsights();
}
function renderHeatmap(){
  const box=$("#heatmap");box.innerHTML="";
  const days=[];
  for(let i=29;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(dateKey(d))}
  days.forEach(day=>{const count=habits.filter(h=>completed(h.id,day)).length;const cell=document.createElement("div");cell.className="heat-cell";cell.dataset.level=habits.length?Math.min(4,Math.ceil(count/habits.length*4)):0;cell.title=`${day}: ${count}/${habits.length}`;box.appendChild(cell)});
}
function renderInsights(){
  const total=logs.filter(l=>l.done).length, active=habits.length?Math.round(logs.filter(l=>l.done&&l.date>=dateKey(new Date(Date.now()-29*86400000))).length/(habits.length*30)*100):0;
  $("#insightSummary").innerHTML=`<div class="stat"><strong>${active}%</strong><span>30-day consistency</span></div><div class="stat"><strong>${habits.reduce((m,h)=>Math.max(m,bestStreak(h.id)),0)}</strong><span>Best streak</span></div><div class="stat"><strong>${total}</strong><span>Lifetime check-ins</span></div>`;
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}
function openHabit(h){
  $("#habitId").value=h?.id||"";$("#habitName").value=h?.name||"";$("#habitDescription").value=h?.description||"";$("#habitCategory").value=h?.category||"Health";$("#habitFrequency").value=h?.frequency||"daily";$("#habitColor").value=h?.color||"#7c3aed";$("#dialogTitle").textContent=h?"Edit habit":"Add a habit";$("#habitDialog").showModal();$("#habitName").focus();
}
async function saveHabit(e){e.preventDefault();const id=$("#habitId").value||crypto.randomUUID();await put("habits",{id,name:$("#habitName").value.trim(),description:$("#habitDescription").value.trim(),category:$("#habitCategory").value,frequency:$("#habitFrequency").value,color:$("#habitColor").value,createdAt:Date.now()});$("#habitDialog").close();e.target.reset();await refresh()}
async function exportData(){const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),habits,logs},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="habitflow-backup.json";a.click();URL.revokeObjectURL(a.href)}
async function importData(file){
  try{const data=JSON.parse(await file.text());if(!Array.isArray(data.habits)||!Array.isArray(data.logs))throw new Error("Invalid backup");
    for(const h of data.habits)if(h.id&&h.name)await put("habits",h);for(const l of data.logs)if(l.id&&l.habitId&&l.date)await put("logs",l);await refresh();alert("Backup imported successfully.");
  }catch(e){alert("That file is not a valid HabitFlow backup.")}
}
function setup(){
  $("#addHabitBtn").onclick=()=>openHabit();$("#closeDialog").onclick=()=>$("#habitDialog").close();$("#cancelDialog").onclick=()=>$("#habitDialog").close();$("#habitForm").onsubmit=saveHabit;
  $("#themeBtn").onclick=()=>{const dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"light";localStorage.setItem("habitflow-theme",document.documentElement.dataset.theme)};
  $("#exportBtn").onclick=exportData;$("#importInput").onchange=e=>e.target.files[0]&&importData(e.target.files[0]);
  $("#habitList").onclick=async e=>{const t=e.target.closest("[data-toggle]");if(t)return toggleHabit(t.dataset.toggle);const edit=e.target.closest("[data-edit]");if(edit)return openHabit(habits.find(h=>h.id===edit.dataset.edit));const delb=e.target.closest("[data-delete]");if(delb&&confirm("Archive this habit?")){await del("habits",delb.dataset.delete);logs.filter(l=>l.habitId===delb.dataset.delete).forEach(l=>del("logs",l.id));await refresh()}};
  $$(".nav-btn").forEach(b=>b.onclick=()=>{$$(".nav-btn").forEach(x=>x.classList.remove("active"));b.classList.add("active");$$(".view").forEach(v=>v.classList.remove("active"));$("#"+b.dataset.view).classList.add("active")});
  window.addEventListener("online",()=>$("#offlineBanner").hidden=true);window.addEventListener("offline",()=>$("#offlineBanner").hidden=false);
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;$("#installBtn").disabled=false});
  $("#installBtn").onclick=async()=>{if(deferredInstallPrompt){deferredInstallPrompt.prompt();deferredInstallPrompt=null;$("#installBtn").disabled=true}};
}
(async()=>{if(localStorage.getItem("habitflow-theme")==="dark")document.documentElement.dataset.theme="dark";setup();if(!navigator.onLine)$("#offlineBanner").hidden=false;try{await openDB();await refresh();if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js")}catch(e){console.error(e);alert("HabitFlow could not initialize local storage.")}})();
