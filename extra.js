(()=>{
const mine=k=>/^(note-|scout-|hqver|mechdb$|watch$)/.test(k);
const get_=()=>{try{const a=JSON.parse(localStorage.getItem("watch"));return Array.isArray(a)?a.map(Number).filter(Boolean):[]}catch(e){return []}};
const set_=a=>{try{localStorage.setItem("watch",JSON.stringify(a))}catch(e){alert("Could not save.")}};
const dump=()=>JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(mine).map(k=>[k,localStorage.getItem(k)])));
async function fill(){const el=$("#wl");if(!el)return;const a=get_(),s=season();if(!a.length)return el.innerHTML="<p class=m>No teams yet.</p>";
el.textContent="Loading…";try{
const h=await history(a),label=await names(s,h.flatMap(t=>Object.keys(t.by)));
const rows=await Promise.all(h.map(async t=>{const [i,q]=await Promise.all([safe("/teams/"+t.n),safe(`/teams/${t.n}/quick-stats?season=${s}`)]);const c=Object.keys(t.by).sort((x,y)=>label.date(x).localeCompare(label.date(y))).pop(),v=c&&t.by[c];
return [`<a href="#team-${t.n}">${t.n} ${esc(i.d?.name)}</a>`,num(q.d?.tot),c?`${label(c)}<br>Average alliance score: ${(v.reduce((x,y)=>x+y)/v.length).toFixed(1)}`:"No scored matches returned",`<button data-unwatch="${t.n}">Remove</button>`]}));
if(s==season())el.innerHTML=table(["Team","Total estimate","Latest event",""],rows)}catch(e){el.textContent="Could not load: "+e.message}}
const home=V["command-center"];
V["command-center"]=()=>{setTimeout(fill);const card=(h,t,d)=>`<a class="tile" href="#${h}"><b>${t}</b><small>${d}</small></a>`;return `<section class="hero"><h1>CNapSys 22586</h1><p>Zalău, Romania · ${SN[season()]}</p></section><div class="tiles">${card("live-event","Live Event","Scout at a competition")}${card("performance-lab","Performance Lab","Compare teams")}${card("match-intelligence","Match Briefing","Prepare the next match")}${card("mechanism-database","Mechanisms","Study robot designs")}</div>`+home()+box("Watchlist, "+SN[season()],`<input id="wn" inputmode="numeric" placeholder="Team number" aria-label="Team number"> <button data-do="watch">Add team</button><div id="wl"></div>`)
+box("Full backup",`<p class=m>Saves your notes, robot profiles, scouting, library entries and watchlist. The file may contain private notes, so keep it off GitHub.</p><button data-do="full">Download backup</button><p><label>Restore from a backup file<br><input id="rf" type="file" accept=".json,application/json"></label></p>`)};
addEventListener("click",e=>{const d=e.target.dataset;
if(d.do=="watch"){const n=+$("#wn").value.trim();if(!Number.isInteger(n)||n<1)return alert("Enter a team number.");set_([...new Set([...get_(),n])]);$("#wn").value="";fill()}
if(d.unwatch){set_(get_().filter(n=>n!=d.unwatch));fill()}
if(d.do=="full"){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([dump()],{type:"application/json"}));a.download=`ftc-backup-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove()}});
addEventListener("change",async e=>{if(e.target.id!="rf"||!e.target.files[0])return;try{
const o=Object.entries(JSON.parse(await e.target.files[0].text())).filter(([k,v])=>mine(k)&&typeof v=="string");
if(!o.length)throw 0;if(!confirm(`Restore ${o.length} saved items? Matching items on this device will be replaced.`))return;
o.forEach(([k,v])=>localStorage.setItem(k,v));alert("Restored.");location.reload()}catch(err){alert("That file could not be restored.")}});
show();
})();
