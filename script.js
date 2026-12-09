const events = [
 {id:"techfest",title:"TechNova 2026",category:"Technical",date:"2026-12-18",time:"10:00 AM",venue:"Main Auditorium",icon:"⌘",description:"A day of innovation, coding challenges, project showcases and fresh ideas.",seats:120},
 {id:"musicnight",title:"Rhythm & Roots",category:"Cultural",date:"2026-12-20",time:"5:30 PM",venue:"Open Air Theatre",icon:"♫",description:"An evening of live music, dance performances and unforgettable campus energy.",seats:200},
 {id:"football",title:"Campus Football Cup",category:"Sports",date:"2026-12-22",time:"8:00 AM",venue:"College Sports Ground",icon:"⚽",description:"Bring your team spirit and cheer for your department in the campus tournament.",seats:80},
 {id:"designlab",title:"Design Thinking Lab",category:"Workshop",date:"2026-12-24",time:"11:00 AM",venue:"Innovation Lab",icon:"✳",description:"Learn to turn everyday problems into creative solutions with hands-on activities.",seats:45},
 {id:"hackathon",title:"24-Hour Hackathon",category:"Technical",date:"2026-12-27",time:"9:00 AM",venue:"Computer Centre",icon:"⌁",description:"Build, collaborate and present your ideas in a fast-paced team challenge.",seats:60},
 {id:"artday",title:"Canvas Carnival",category:"Cultural",date:"2026-12-29",time:"12:00 PM",venue:"Student Activity Centre",icon:"✿",description:"Celebrate creativity with painting, crafts, photography and an art showcase.",seats:100}
];
const $ = id => document.getElementById(id);
let activeCategory = "All";
let registrations = JSON.parse(localStorage.getItem("campusConnectRegistrations") || "[]");
const dateParts = date => { const d = new Date(date+"T00:00:00"); return {day:d.getDate(),month:d.toLocaleString("en",{month:"short"}),full:d.toLocaleDateString("en",{day:"numeric",month:"short",year:"numeric"})}; };
function renderEvents(){
 const query=$("searchInput").value.trim().toLowerCase();
 const filtered=events.filter(e=>(activeCategory==="All"||e.category===activeCategory)&&`${e.title} ${e.category} ${e.venue} ${e.description}`.toLowerCase().includes(query));
 $("eventGrid").innerHTML=filtered.map(e=>{const d=dateParts(e.date);return `<article class="event-card"><div class="event-visual visual-${e.category.toLowerCase()}"><span class="category-tag">${e.category.toUpperCase()}</span><span class="visual-icon">${e.icon}</span><span class="event-date"><b>${d.day}</b>${d.month.toUpperCase()}</span></div><div class="event-info"><div class="event-meta"><span>◷ ${e.time}</span><span>⌖ ${e.venue}</span></div><h3>${e.title}</h3><p>${e.description}</p><div class="event-footer"><span>${e.seats} spots available*</span><button class="register-link" data-register="${e.id}">Register now ↗</button></div></div></article>`}).join("");
 $("emptyState").hidden=filtered.length>0;
}
function renderRegistrations(){
 $("registrationCount").textContent=registrations.length;
 if(!registrations.length){$("registrationList").innerHTML='<div class="no-registrations">✳<br><b>No registrations yet</b><span>Explore events and save your spot.</span></div>';return;}
 $("registrationList").innerHTML=registrations.map(r=>`<div class="registration-item"><div><b>${escapeHtml(r.eventTitle)}</b><span>${escapeHtml(r.name)} · ${dateParts(r.date).full}</span></div><button class="cancel-btn" data-cancel="${r.id}">Cancel</button></div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function save(){localStorage.setItem("campusConnectRegistrations",JSON.stringify(registrations));renderRegistrations();}
function showToast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600);}
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderEvents();});
$("clearFilters").addEventListener("click",()=>{activeCategory="All";$("searchInput").value="";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));renderEvents();});
$("searchInput").addEventListener("input",renderEvents);
$("eventGrid").addEventListener("click",e=>{const b=e.target.closest("[data-register]");if(!b)return;const event=events.find(x=>x.id===b.dataset.register);if(registrations.some(r=>r.id===event.id)){showToast("You're already registered for this event.");return;}$("selectedEventId").value=event.id;$("dialogEventName").textContent=event.title+" · "+dateParts(event.date).full;$("formMessage").textContent="";$("registrationDialog").showModal();});
$("closeDialog").addEventListener("click",()=>$("registrationDialog").close());
$("registrationDialog").addEventListener("click",e=>{if(e.target===$("registrationDialog"))$("registrationDialog").close();});
$("registrationForm").addEventListener("submit",e=>{e.preventDefault();const event=events.find(x=>x.id===$("selectedEventId").value);if(!event)return;if(registrations.some(r=>r.id===event.id)){showToast("You're already registered for this event.");$("registrationDialog").close();return;}registrations.push({id:event.id,eventTitle:event.title,date:event.date,name:$("studentName").value.trim(),email:$("studentEmail").value.trim(),course:$("studentCourse").value.trim()});save();$("registrationDialog").close();$("registrationForm").reset();showToast("Registration confirmed! See you there.");});
$("registrationList").addEventListener("click",e=>{const b=e.target.closest("[data-cancel]");if(!b)return;registrations=registrations.filter(r=>r.id!==b.dataset.cancel);save();showToast("Registration cancelled.");});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
renderEvents();renderRegistrations();