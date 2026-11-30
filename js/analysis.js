"use strict";
const pitchHist=[]; let shownMidi=null, lastNoteT=0, noteStart=0, histLastMidi=null;
let chordHist=[], shownChord=null, lastChordT=0, histLastChord=null;
let curPitch=null;
let likely=null;
const fluxHist=[]; let lastOnset=0; const onsets=[];
let lastRmsDb=-120; const chromaAvg=new Float32Array(12); let justOnset=false;

function median(a){ const b=[...a].sort((x,y)=>x-y); return b[b.length>>1]; }

function addHistory(text,cls){
  const s=document.createElement("span"); s.textContent=text; if(cls) s.className=cls;
  ui.hist.prepend(s); while(ui.hist.children.length>24) ui.hist.lastChild.remove();
}

function loop(){
  if(!running) return;
  requestAnimationFrame(loop);
  const now=performance.now();
  analyser.getFloatTimeDomainData(tBuf);
  analyser.getFloatFrequencyData(fBuf);
  const sr=ctx.sampleRate;
  let ss=0; for(let i=tBuf.length-YIN_N;i<tBuf.length;i++) ss+=tBuf[i]*tBuf[i];
  const rmsDb=10*Math.log10(ss/YIN_N+1e-12);
  ui.meter.style.width=Math.max(0,Math.min(100,(rmsDb+80)/80*100))+"%";
  const gate=+ui.gate.value, loud=rmsDb>gate;

  if(!prevDb) prevDb=new Float32Array(fBuf.length);
  let flux=0; const kMax=Math.floor(5000*analyser.fftSize/sr);
  for(let k=2;k<kMax;k++){ const a=Math.max(fBuf[k],-100), b=Math.max(prevDb[k],-100); if(a>b) flux+=a-b; }
  prevDb.set(fBuf);
  flux/=kMax;
  fluxHist.push(flux); if(fluxHist.length>40) fluxHist.shift();
  const mean=fluxHist.reduce((a,b)=>a+b,0)/fluxHist.length;
  const sd=Math.sqrt(fluxHist.reduce((a,b)=>a+(b-mean)*(b-mean),0)/fluxHist.length);
  const tNow=ctx.currentTime; justOnset=false;
  if(loud && flux>mean+1.8*sd && flux>1.2 && rmsDb>lastRmsDb-1 && tNow-lastOnset>0.09){ lastOnset=tNow; justOnset=true; registerOnset(tNow); }
  lastRmsDb=rmsDb;

  let p=null;
  if(loud){
    const r=yin(tBuf.subarray(tBuf.length-YIN_N), sr, 0.12);
    if(r && r.clarity>0.82 && r.freq>70 && r.freq<1400) p=r;
  }
  if(p){ pitchHist.push(freqToMidiF(p.freq)); if(pitchHist.length>5) pitchHist.shift(); }
  else if(pitchHist.length) pitchHist.shift();

  curPitch=null;
  if(pitchHist.length>=3){
    const mf=median(pitchHist), m=Math.round(mf);
    const agree=pitchHist.filter(x=>Math.abs(x-mf)<0.5).length;
    if(agree>=3){
      curPitch={midi:m,cents:Math.round((mf-m)*100),freq:midiToFreq(mf)};
      if(m!==shownMidi){ shownMidi=m; noteStart=now; likely=likelyPosition(m); if(likely&&likely.f>0) handPos=handPos*0.6+likely.f*0.4; }
      lastNoteT=now;
    }
  }

  let chordNow=null, chroma=null;
  const chordMode=ui.mode.value==="chord";
  if(loud && chordMode){
    const c=chromaFromSpectrum(fBuf);
    if(justOnset){ chromaAvg.set(c); } else for(let i=0;i<12;i++) chromaAvg[i]=chromaAvg[i]*0.75+c[i]*0.25;
    let mx=0; for(const x of chromaAvg) mx=Math.max(mx,x); chroma=chromaAvg.map(x=>x/(mx||1));
    const r=matchChord(chroma);
    if(r.active>=3 && r.score>0.80 && r.margin>0.01) chordNow=r;
  }
  chordHist.push(chordNow?chordNow.chord.label:null); if(chordHist.length>6) chordHist.shift();
  const counts={}; for(const c of chordHist) if(c) counts[c]=(counts[c]||0)+1;
  let topC=null, topN=0; for(const c in counts) if(counts[c]>topN){topN=counts[c];topC=c;}
  if(topC && topN>=4){ const t=TEMPLATES.find(x=>x.label===topC); shownChord={t,score:chordNow?chordNow.score:shownChord?.score||0}; lastChordT=now; }
  if(chroma) chromaBars.forEach((b,i)=>b.style.height=(6+Math.round(chroma[i]*9)*6)+"px");
  else chromaBars.forEach(b=>b.style.height="4px");

  const mode=ui.mode.value;
  const noteAge=now-lastNoteT, chordAge=now-lastChordT;
  const noteFade= shownMidi===null ? 0 : (noteAge<250?1:Math.max(0,1-(noteAge-250)/1500));
  const chordFade= shownChord ? (chordAge<300?1:Math.max(0,1-(chordAge-300)/1800)) : 0;

  if(shownMidi!==null && noteFade>0){
    ui.note.textContent=noteName(shownMidi); ui.oct.textContent=octave(shownMidi);
    ui.note.classList.toggle("dim", noteAge>250);
    if(curPitch){
      ui.centsBar.style.left=(50+Math.max(-50,Math.min(50,curPitch.cents)))+"%";
      ui.centsTxt.textContent= Math.abs(curPitch.cents)<=5 ? "In tune" : (curPitch.cents>0? curPitch.cents+" cents sharp" : (-curPitch.cents)+" cents flat");
      ui.freq.textContent=curPitch.freq.toFixed(1)+" Hz";
    }
    const ps=positionsFor(shownMidi);
    ui.pos.innerHTML= likely ? "Likely: <b>string "+(likely.s+1)+"</b>, "+(likely.f===0?"<b>open</b>":"<b>fret "+likely.f+"</b>")+" <span class='muted'>· "+ps.length+" place"+(ps.length===1?"":"s")+" on the neck</span>" : "";
    if(!chordMode && noteAge<250 && now-noteStart>120 && histLastMidi!==shownMidi){ histLastMidi=shownMidi; addHistory(noteName(shownMidi)+octave(shownMidi)); }
  } else {
    if(noteAge>3000) handPos=handPos*0.98+2*0.02;
    ui.note.textContent="–"; ui.note.classList.add("dim"); ui.oct.textContent=""; ui.freq.textContent=""; ui.pos.textContent=""; ui.centsTxt.textContent="Play a single note"; ui.centsBar.style.left="50%";
    if(noteAge>2000) histLastMidi=null;
  }
  if(shownChord && chordFade>0){
    ui.chord.textContent=shownChord.t.label; ui.chord.classList.toggle("dim",chordAge>300);
    ui.chordConf.textContent=shownChord.t.type.name+" · notes "+shownChord.t.tones.map(n=>NAMES[n]).join(" ");
    if(chordAge<300 && histLastChord!==shownChord.t.label){ histLastChord=shownChord.t.label; addHistory(shownChord.t.label,"ch"); }
  } else { ui.chord.textContent="–"; ui.chord.classList.add("dim"); ui.chordConf.textContent= chordMode ? "Strum a chord" : "Set “Show” to Chords to turn this on"; if(chordAge>2500) histLastChord=null; }

  const target=practice.active?practice.target:null;
  if(mode==="chord" && shownChord && chordFade>0) renderBoard({kind:"chord",tones:shownChord.t.tones,root:shownChord.t.root,fade:chordFade,maxFret:4,target,hideName:practice.hide});
  else if(shownMidi!==null && noteFade>0) renderBoard({kind:"note",midi:shownMidi,likely,fade:noteFade,target,hideName:practice.hide});
  else renderBoard({kind:null,target,hideName:practice.hide});

  updateTuner();
  practiceTick(now);
  drawTimeline();
}
