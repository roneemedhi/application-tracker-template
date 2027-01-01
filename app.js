"use strict";
var STATUSES=["Saved","Applied","Screening","Interview","Final Round","Offer","Rejected","Withdrawn"];
var FREE_LIMIT=10;
// Count clamp explained: every displayed count is limited to 0-1,000,000
// so malformed or oversized stored data can never show NaN, Infinity or a
// wild total. There are no numeric inputs; text fields keep maxlength.
function clampCount(n){n=Number(n);return Math.min(1000000,Math.max(0,Number.isFinite(n)?Math.round(n):0));}
function cleanText(v,max){return String(v==null?"":v).slice(0,max);}
function cleanDate(v){v=cleanText(v,10);return /^\d{4}-\d{2}-\d{2}$/.test(v)?v:"";}
function cleanItem(it,i){
 if(!it||typeof it!=="object")return null;
 return {id:cleanText(it.id,40)||("row-"+i),
  company:cleanText(it.company,80),role:cleanText(it.role,100),
  status:STATUSES.indexOf(it.status)>=0?it.status:"Saved",
  priority:["High","Medium","Low"].indexOf(it.priority)>=0?it.priority:"Medium",
  applied:cleanDate(it.applied),followUp:cleanDate(it.followUp),
  nextStep:cleanText(it.nextStep,140),notes:cleanText(it.notes,500)};
}
var STORE_KEY="application-tracker-demo-v1";
var UNLOCK_KEY="application-tracker-unlocked-v1";
var UNLOCK_HASH="9bf698341e2bc5c43f6680d5845f950a17340257b11819bc3f02e3db10107291";
function isoOffset(days){var d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10);}
var SAMPLE=[
 {id:"s1",company:"Acme Cloud (Sample)",role:"Senior Product Manager (Sample)",status:"Interview",priority:"High",applied:isoOffset(-14),followUp:isoOffset(1),nextStep:"Prepare for panel round (sample)",notes:"Fictional sample row."},
 {id:"s2",company:"Nimbus Health (Sample)",role:"Product Lead (Sample)",status:"Applied",priority:"High",applied:isoOffset(-6),followUp:isoOffset(2),nextStep:"Send follow-up email (sample)",notes:"Fictional sample row."},
 {id:"s3",company:"BrightCart (Sample)",role:"Growth Product Manager (Sample)",status:"Screening",priority:"Medium",applied:isoOffset(-9),followUp:isoOffset(0),nextStep:"Recruiter screen this week (sample)",notes:"Fictional sample row."},
 {id:"s4",company:"Orbital Finance (Sample)",role:"Head of Product (Sample)",status:"Saved",priority:"Medium",applied:"",followUp:isoOffset(4),nextStep:"Tailor CV and apply (sample)",notes:"Fictional sample row."},
 {id:"s5",company:"GreenGrid Energy (Sample)",role:"AI Product Manager (Sample)",status:"Final Round",priority:"High",applied:isoOffset(-21),followUp:isoOffset(-1),nextStep:"Chase final-round outcome (sample)",notes:"Fictional sample row."},
 {id:"s6",company:"PixelWorks Studio (Sample)",role:"Product Manager (Sample)",status:"Offer",priority:"High",applied:isoOffset(-30),followUp:isoOffset(3),nextStep:"Review offer terms (sample)",notes:"Fictional sample row."},
 {id:"s7",company:"Harbor Logistics (Sample)",role:"Platform Product Manager (Sample)",status:"Rejected",priority:"Low",applied:isoOffset(-25),followUp:"",nextStep:"Ask for feedback (sample)",notes:"Fictional sample row."}
];
var state={items:load(),editingId:null};
function load(){try{var raw=localStorage.getItem(STORE_KEY);if(raw){var p=JSON.parse(raw);if(Array.isArray(p))return p.map(cleanItem).filter(Boolean);}}catch(e){}return SAMPLE.slice();}
function save(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state.items));}catch(e){}}
function isUnlocked(){try{return localStorage.getItem(UNLOCK_KEY)==="1";}catch(e){return false;}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function badgeClass(s){return s.toLowerCase().replace(/\s+/g,"-");}
function followUpHtml(d){
 if(!d)return '<span class="muted">—</span>';
 var today=isoOffset(0),soon=isoOffset(3);
 if(d<today)return '<span class="overdue">'+esc(d)+' (overdue)</span>';
 if(d===today)return '<span class="due">'+esc(d)+' (today)</span>';
 if(d<=soon)return '<span class="due">'+esc(d)+'</span>';
 return esc(d);
}
function visibleItems(){
 var q=document.getElementById("search").value.trim().toLowerCase();
 var f=document.getElementById("statusFilter").value;
 var sort=document.getElementById("sortBy").value;
 var list=state.items.filter(function(it){
   if(f&&it.status!==f)return false;
   if(q&&((it.company+" "+it.role+" "+it.nextStep).toLowerCase().indexOf(q)===-1))return false;
   return true;
 });
 list.sort(function(a,b){
   if(sort==="company")return a.company.localeCompare(b.company);
   var k=sort==="applied"?"applied":"followUp";
   return (a[k]||"9999-99-99").localeCompare(b[k]||"9999-99-99");
 });
 return list;
}
function render(){
 var items=state.items;
 var active=items.filter(function(i){return ["Rejected","Withdrawn","Offer"].indexOf(i.status)===-1;}).length;
 var interviews=items.filter(function(i){return i.status==="Interview"||i.status==="Final Round";}).length;
 var offers=items.filter(function(i){return i.status==="Offer";}).length;
 var due=items.filter(function(i){return i.followUp&&i.followUp<=isoOffset(3)&&["Rejected","Withdrawn"].indexOf(i.status)===-1;}).length;
 document.getElementById("stats").innerHTML=
  [["Total",clampCount(items.length)],["Active",clampCount(active)],["In interviews",clampCount(interviews)],["Offers",clampCount(offers)],["Follow-ups due ≤3 days",clampCount(due)]]
  .map(function(s){return '<div class="stat"><b>'+s[1]+'</b><span>'+s[0]+'</span></div>';}).join("");
 document.getElementById("limitNote").textContent=isUnlocked()
   ?"Full template unlocked: unlimited applications + CSV export."
   :"Free demo: "+clampCount(items.length)+" / "+FREE_LIMIT+" applications. Unlock the full template (₹499) for unlimited rows and CSV export.";
 var list=visibleItems();
 document.getElementById("rows").innerHTML=list.length?list.map(function(it){
  return '<tr><td data-label="Company"><strong>'+esc(it.company)+"</strong>"+(it.notes?'<div class="small muted">'+esc(it.notes)+"</div>":"")+"</td>"
   +'<td data-label="Role">'+esc(it.role)+"</td>"
   +'<td data-label="Status"><span class="badge '+badgeClass(it.status)+'">'+esc(it.status)+"</span></td>"
   +'<td data-label="Applied">'+esc(it.applied||"—")+'</td><td data-label="Follow-up">'+followUpHtml(it.followUp)+"</td>"
   +'<td data-label="Priority">'+esc(it.priority)+'</td><td data-label="Next step">'+esc(it.nextStep||"—")+"</td>"
   +'<td class="row-actions" data-label="Actions"><button type="button" data-edit="'+esc(it.id)+'">Edit</button>'
   +'<button type="button" data-del="'+esc(it.id)+'">Delete</button></td></tr>';
 }).join(""):'<tr><td colspan="8" class="muted">No applications match. Add one, or reset to the sample data.</td></tr>';
}
function openDialog(item){
 state.editingId=item?item.id:null;
 document.getElementById("dialogTitle").textContent=item?"Edit application":"Add application";
 var form=document.getElementById("editForm");
 form.reset();
 if(item){["company","role","status","priority","applied","followUp","nextStep","notes"].forEach(function(k){form.elements[k].value=item[k]||"";});}
 var dlg=document.getElementById("editDialog");
 if(typeof dlg.showModal==="function")dlg.showModal();else dlg.setAttribute("open","");
}
function closeDialog(){var dlg=document.getElementById("editDialog");if(dlg.open)dlg.close();else dlg.removeAttribute("open");}
function exportCsv(){
 if(!isUnlocked()){document.getElementById("unlockMsg").className="msg err";document.getElementById("unlockMsg").textContent="CSV export is part of the full template (₹499). Enquire first (payments paused); existing buyers enter your activation code.";document.getElementById("pricing").scrollIntoView({behavior:"smooth"});return;}
 var head=["Company","Role","Status","Priority","Applied","Follow-up","Next step","Notes"];
 function cell(v){return '"'+String(v==null?"":v).replace(/"/g,'""')+'"';}
 var lines=[head.map(cell).join(",")].concat(state.items.map(function(it){
   return [it.company,it.role,it.status,it.priority,it.applied,it.followUp,it.nextStep,it.notes].map(cell).join(",");
 }));
 var blob=new Blob([lines.join("\n")],{type:"text/csv"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="application-tracker.csv";a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);},1000);
}
async function sha256Hex(text){
 var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
 return Array.from(new Uint8Array(buf)).map(function(b){return b.toString(16).padStart(2,"0");}).join("");
}
async function tryUnlock(){
 var code=document.getElementById("unlockCode").value.trim().toUpperCase();
 var msg=document.getElementById("unlockMsg");
 if(!code){msg.className="msg err";msg.textContent="Existing buyers only: enter your activation code.";return;}
 try{
   var hash=await sha256Hex(code);
   if(hash===UNLOCK_HASH){localStorage.setItem(UNLOCK_KEY,"1");msg.className="msg ok";msg.textContent="Unlocked — unlimited applications and CSV export are now active on this device.";render();}
   else{msg.className="msg err";msg.textContent="That code is not valid. Check it, or contact the seller (existing buyers: include your previous payment reference).";}
 }catch(e){msg.className="msg err";msg.textContent="Unlock needs a secure (https) page. Please open the live site and try again.";}
}
function init(){
 var filter=document.getElementById("statusFilter"),formStatus=document.getElementById("formStatus");
 STATUSES.forEach(function(s){
   var o=document.createElement("option");o.value=s;o.textContent=s;filter.appendChild(o);
   var o2=document.createElement("option");o2.value=s;o2.textContent=s;formStatus.appendChild(o2);
 });
 // Theme is applied pre-paint by external theme.js (saved choice in
 // application-tracker-theme, else prefers-color-scheme); the toggle
 // button carries data-theme-toggle and aria-pressed, synced by theme.js.
 ["search","statusFilter","sortBy"].forEach(function(id){
   document.getElementById(id).addEventListener("input",render);
   document.getElementById(id).addEventListener("change",render);
 });
 document.getElementById("addBtn").addEventListener("click",function(){
   if(!isUnlocked()&&state.items.length>=FREE_LIMIT){
     document.getElementById("unlockMsg").className="msg err";
     document.getElementById("unlockMsg").textContent="Free demo limit reached ("+FREE_LIMIT+" applications). Unlock the full template (₹499) for unlimited rows.";
     document.getElementById("pricing").scrollIntoView({behavior:"smooth"});return;
   }
   openDialog(null);
 });
 document.getElementById("rows").addEventListener("click",function(ev){
   var editId=ev.target.getAttribute&&ev.target.getAttribute("data-edit");
   var delId=ev.target.getAttribute&&ev.target.getAttribute("data-del");
   if(editId){var it=state.items.find(function(x){return x.id===editId;});if(it)openDialog(it);}
   if(delId){if(window.confirm("Delete this application from your browser?")){state.items=state.items.filter(function(x){return x.id!==delId;});save();render();}}
 });
 document.getElementById("cancelBtn").addEventListener("click",closeDialog);
 document.getElementById("editForm").addEventListener("submit",function(ev){
   ev.preventDefault();
   var f=ev.target.elements;
   var data={company:f.company.value.trim(),role:f.role.value.trim(),status:f.status.value,priority:f.priority.value,applied:f.applied.value,followUp:f.followUp.value,nextStep:f.nextStep.value.trim(),notes:f.notes.value.trim()};
   if(!data.company||!data.role)return;
   if(state.editingId){var it=state.items.find(function(x){return x.id===state.editingId;});if(it)Object.assign(it,data);}
   else{data.id="a"+Date.now().toString(36);state.items.push(data);}
   save();closeDialog();render();
 });
 document.getElementById("exportBtn").addEventListener("click",exportCsv);
 document.getElementById("unlockBtn").addEventListener("click",tryUnlock);
 document.getElementById("resetBtn").addEventListener("click",function(){
   if(window.confirm("Replace your entries in this browser with the fictional sample data?")){state.items=SAMPLE.slice();save();render();}
 });
 save();render();
}
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",init);
