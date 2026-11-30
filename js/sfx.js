"use strict";
const sfx={muted: load("mute")==="1", ac:null};
function sfxCtx(){ if(ctx) return ctx; if(!sfx.ac){ try{ sfx.ac=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; } } return sfx.ac; }
function tone(type,f0,t,dur,vol,f1){
  const ac=sfxCtx(); if(!ac||sfx.muted) return;
  if(ac.state==="suspended") ac.resume();
  const o=ac.createOscillator(), g=ac.createGain();
  o.type=type; o.frequency.setValueAtTime(f0,t); if(f1) o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(vol,t); g.gain.setValueAtTime(vol,t+dur*0.7); g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t+dur+0.02);
}
const nf=m=>440*Math.pow(2,(m-69)/12);
function seq(notes,step,type,vol){ const ac=sfxCtx(); if(!ac||sfx.muted) return; let t=ac.currentTime+0.01; for(const n of notes){ if(n!==null) tone(type,nf(n),t,step*0.9,vol); t+=step; } }
const SFX={
  click(){ const ac=sfxCtx(); if(ac) tone("square",1320,ac.currentTime,0.03,0.04); },
  tab(){ seq([84,91],0.04,"square",0.04); },
  start(){ seq([60,64,67,72,76,79,84],0.045,"square",0.05); const ac=sfxCtx(); if(ac) tone("triangle",nf(48),ac.currentTime+0.01,0.32,0.12); },
  stop(){ seq([79,72,67,60],0.05,"square",0.04); },
  correct(){ seq([83,88],0.06,"square",0.05); },
  miss(){ const ac=sfxCtx(); if(ac) tone("square",330,ac.currentTime,0.14,0.035,140); },
  tuned(){ seq([79,86,91],0.05,"triangle",0.12); },
  fanfare(){ seq([72,72,72,76,null,79,null,84],0.08,"square",0.05); const ac=sfxCtx(); if(!ac) return; const t=ac.currentTime+0.01; [48,48,52,55,55,60].forEach((m,i)=>tone("triangle",nf(m),t+i*0.11,0.1,0.12)); },
};
function updMute(){ const b=$("muteBtn"); b.textContent= sfx.muted ? "SFX: OFF" : "SFX: ON"; b.classList.toggle("on",!sfx.muted); store("mute",sfx.muted?"1":"0"); }
$("muteBtn").onclick=()=>{ sfx.muted=!sfx.muted; updMute(); if(!sfx.muted) SFX.correct(); };
updMute();
document.addEventListener("click",e=>{ const b=e.target.closest("button"); if(!b||b.dataset.sfx==="own") return; if(b.dataset.tab) SFX.tab(); else SFX.click(); },true);
$("crtBtn").onclick=()=>{ document.body.classList.toggle("crt"); $("crtBtn").classList.toggle("on",document.body.classList.contains("crt")); store("crt",document.body.classList.contains("crt")?"1":"0"); };
if(load("crt")!=="0"){ document.body.classList.add("crt"); $("crtBtn").classList.add("on"); }
