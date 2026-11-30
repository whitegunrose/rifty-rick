"use strict";
const practice={active:false,target:null,since:0,holdStart:0,score:0,streak:0,times:[],hide:false};
function pickTarget(){
  const mx=+$("maxFret").value, sv=$("strSel").value;
  let ss=[0,1,2,3,4,5]; if(sv==="low") ss=[3,4,5]; else if(sv==="high") ss=[0,1,2]; else if(/^\d$/.test(sv)) ss=[+sv-1];
  let t; do{ t={s:ss[Math.floor(Math.random()*ss.length)], f:Math.floor(Math.random()*(mx+1))}; } while(practice.target && t.s===practice.target.s && t.f===practice.target.f && (ss.length>1||mx>0));
  practice.target=t; practice.since=performance.now(); practice.holdStart=0;
  const m=OPEN[t.s]+t.f;
  $("practiceTarget").innerHTML= practice.hide ? "Play the note at <em>string "+(t.s+1)+", "+(t.f===0?"open":"fret "+t.f)+"</em>. What is it?" : "Play <em>"+noteName(m)+octave(m)+"</em> on string "+(t.s+1)+" ("+STRING_LABEL[t.s]+"), "+(t.f===0?"open":"fret "+t.f);
}
$("practiceBtn").dataset.sfx="own";
$("practiceBtn").onclick=()=>{ (practice.active?SFX.stop:SFX.start)();
  practice.active=!practice.active; practice.hide=$("hideName").checked;
  $("practiceBtn").textContent=practice.active?"Stop drill":"Start note drill"; $("practiceBtn").classList.toggle("on",practice.active);
  if(practice.active){ practice.target=null; pickTarget(); if(!running) $("practiceInfo").textContent="Click Start listening at the top so I can hear you."; }
  else { practice.target=null; $("practiceTarget").textContent="Press “Start note drill”."; renderBoard({kind:null}); }
};
$("hideName").onchange=()=>{ practice.hide=$("hideName").checked; if(practice.active&&practice.target){ const t=practice.target; practice.target=null; practice.target=t; const m=OPEN[t.s]+t.f; $("practiceTarget").innerHTML= practice.hide ? "Play the note at <em>string "+(t.s+1)+", "+(t.f===0?"open":"fret "+t.f)+"</em>. What is it?" : "Play <em>"+noteName(m)+octave(m)+"</em> on string "+(t.s+1)+" ("+STRING_LABEL[t.s]+"), "+(t.f===0?"open":"fret "+t.f);} };
function practiceTick(now){
  if(!practice.active||!practice.target) return;
  const m=OPEN[practice.target.s]+practice.target.f;
  if(curPitch && curPitch.midi===m){
    if(!practice.holdStart) practice.holdStart=now;
    if(now-practice.holdStart>300){
      practice.score++; practice.streak++; practice.times.push((now-practice.since)/1000); if(practice.times.length>20) practice.times.shift();
      $("pScore").textContent=practice.score; $("pStreak").textContent=practice.streak;
      $("pTime").textContent=(practice.times.reduce((a,b)=>a+b,0)/practice.times.length).toFixed(1)+" s";
      $("practiceInfo").textContent="✓ Nice, that was "+noteName(m)+octave(m)+". Next one…";
      if(practice.streak>0 && practice.streak%5===0){ SFX.fanfare(); $("practiceInfo").textContent="★ "+practice.streak+" in a row! ★ Next one…"; } else SFX.correct();
      pickTarget();
    }
  } else {
    practice.holdStart=0;
    if(curPitch && now-practice.since>800 && curPitch.midi!==m){
      $("practiceInfo").textContent="You're playing "+noteName(curPitch.midi)+octave(curPitch.midi)+" · "+(curPitch.midi<m?"go higher (toward the body)":"go lower (toward the headstock)")+".";
      if(practice.streak) { practice.streak=0; $("pStreak").textContent=0; SFX.miss(); }
    }
  }
}
renderBoard({kind:null});
window.__fbl={yin,chromaFromSpectrum,matchChord,likelyPosition,get state(){return {shownMidi,curPitch,shownChord:shownChord&&shownChord.t.label,hits:hits.length,likely};}};
