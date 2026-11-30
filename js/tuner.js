"use strict";
function updateTuner(){
  const boxes=[...tunerStrings.children];
  if(!curPitch){ boxes.forEach(b=>b.classList.remove("near")); [...leds.children].forEach((d,i)=>d.className=i===10?"mid":""); return; }
  const mf=freqToMidiF(curPitch.freq);
  let bs=0, bd=1e9; for(let s=0;s<6;s++){ const d=Math.abs(mf-OPEN[s]); if(d<bd){bd=d;bs=s;} }
  const near=bd<1.5;
  const cents= near ? Math.round((mf-OPEN[bs])*100) : curPitch.cents;
  const c=Math.max(-50,Math.min(50,cents));
  const li=Math.round(c/5)+10, ok=Math.abs(cents)<=5;
  [...leds.children].forEach((d,i)=>{ const on= ok ? Math.abs(i-10)<=1 : i===li; d.className=(i===10?"mid ":"")+(on?"lit":"")+(on&&ok?" ok":""); });
  $("tunerNote").textContent= near ? noteName(OPEN[bs])+octave(OPEN[bs]) : noteName(curPitch.midi)+octave(curPitch.midi);
  $("tunerInfo").textContent= near ? ("String "+(bs+1)+" · "+(Math.abs(cents)<=5?"in tune ✓":(cents>0?cents+" cents sharp: loosen a little":(-cents)+" cents flat: tighten a little"))) : curPitch.freq.toFixed(1)+" Hz · not near an open string";
  boxes.forEach(b=>{ const s=+b.dataset.s; b.classList.toggle("near",near&&s===bs); if(near&&s===bs&&Math.abs(cents)<=5){ if(!b.classList.contains("tuned")) SFX.tuned(); b.classList.add("tuned"); } else if(near&&s===bs) b.classList.remove("tuned"); });
}
