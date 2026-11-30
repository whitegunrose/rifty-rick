"use strict";
const $=id=>document.getElementById(id);
const ui={start:$("startBtn"),dev:$("deviceSel"),meter:$("meterFill"),gateMark:$("meterGate"),gate:$("gate"),gateTxt:$("gateTxt"),
  status:$("status"),note:$("noteName"),oct:$("noteOct"),freq:$("noteFreq"),centsBar:$("centsBar"),centsTxt:$("centsTxt"),pos:$("posTxt"),
  chord:$("chordName"),chordConf:$("chordConf"),chroma:$("chroma"),hist:$("history"),mode:$("modeSel"),banner:$("banner")};
for(let i=0;i<12;i++){ ui.chroma.appendChild(document.createElement("div")); const l=document.createElement("span"); l.textContent=NAMES[i]; $("chromaL").appendChild(l); }
const chromaBars=[...ui.chroma.children];
function store(k,v){ try{ localStorage.setItem("fbl_"+k,v);}catch(e){} }
function load(k){ try{ return localStorage.getItem("fbl_"+k);}catch(e){ return null; } }
if(load("gate")) ui.gate.value=load("gate");
if(load("mode")) ui.mode.value=load("mode");
function updGate(){ ui.gateTxt.textContent=ui.gate.value+" dB"; ui.gateMark.style.left=((+ui.gate.value+80)/80*100)+"%"; store("gate",ui.gate.value); }
ui.gate.oninput=updGate; updGate();
ui.mode.onchange=()=>store("mode",ui.mode.value);
