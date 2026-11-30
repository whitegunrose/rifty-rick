"use strict";
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{
  document.querySelectorAll("#tabs button").forEach(x=>x.classList.toggle("active",x===b));
  document.querySelectorAll(".tabpanel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+b.dataset.tab));
  if(b.dataset.tab==="rhythm") sizeTimeline();
});

const tunerStrings=$("tunerStrings");
for(let s=5;s>=0;s--){ const d=document.createElement("div"); d.dataset.s=s; d.innerHTML="<b>"+(s+1)+"</b><br>"+noteName(OPEN[s])+octave(OPEN[s]); tunerStrings.appendChild(d); }
const leds=$("leds"); for(let i=0;i<21;i++){ const d=document.createElement("i"); if(i===10) d.className="mid"; leds.appendChild(d); }
