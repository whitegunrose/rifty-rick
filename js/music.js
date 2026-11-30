"use strict";
const NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const OPEN = [64,59,55,50,45,40];
const STRING_LABEL = ["high E","B","G","D","A","low E"];
const OPEN_NAME = ["E","B","G","D","A","E"];
const FRETS = 22;
const midiToFreq = m => 440*Math.pow(2,(m-69)/12);
const freqToMidiF = f => 69+12*Math.log2(f/440);
const noteName = m => NAMES[((m%12)+12)%12];
const octave = m => Math.floor(m/12)-1;

function yin(buf, sr, threshold){
  threshold = threshold || 0.12;
  const tauMin = Math.max(2, Math.floor(sr/1400));
  const tauMax = Math.min(Math.floor(sr/65), Math.floor(buf.length/2));
  const W = buf.length - tauMax;
  const d = new Float32Array(tauMax+1);
  for(let tau=1; tau<=tauMax; tau++){
    let s=0;
    for(let i=0;i<W;i++){ const x=buf[i]-buf[i+tau]; s+=x*x; }
    d[tau]=s;
  }
  d[0]=1; let run=0;
  for(let tau=1; tau<=tauMax; tau++){ run+=d[tau]; d[tau]= run>0 ? d[tau]*tau/run : 1; }
  let tau=-1;
  for(let t=tauMin; t<tauMax; t++){
    if(d[t]<threshold){ while(t+1<tauMax && d[t+1]<d[t]) t++; tau=t; break; }
  }
  if(tau<0){
    let best=1, bt=-1;
    for(let t=tauMin;t<tauMax;t++) if(d[t]<best){best=d[t];bt=t;}
    if(best<0.3) tau=bt; else return null;
  }
  let better=tau;
  if(tau>1 && tau<tauMax){
    const a=d[tau-1], b=d[tau], c=d[tau+1], den=a-2*b+c;
    if(den!==0) better = tau + 0.5*(a-c)/den;
  }
  return {freq: sr/better, clarity: 1-d[tau]};
}

const CHORD_TYPES = [
  {suf:"",    name:"major",     iv:[0,4,7],    w:1.00},
  {suf:"m",   name:"minor",     iv:[0,3,7],    w:1.00},
  {suf:"7",   name:"dominant 7",iv:[0,4,7,10], w:0.93},
  {suf:"m7",  name:"minor 7",   iv:[0,3,7,10], w:0.92},
  {suf:"maj7",name:"major 7",   iv:[0,4,7,11], w:0.91},
  {suf:"5",   name:"power chord",iv:[0,7],     w:0.90},
  {suf:"sus2",name:"sus2",      iv:[0,2,7],    w:0.90},
  {suf:"sus4",name:"sus4",      iv:[0,5,7],    w:0.90},
];
const TEMPLATES=[];
for(let r=0;r<12;r++) for(const t of CHORD_TYPES){
  const v=new Float32Array(12); for(const i of t.iv) v[(r+i)%12]= i===0?1.15:1;
  let n=0; for(const x of v) n+=x*x; n=Math.sqrt(n); for(let k=0;k<12;k++) v[k]/=n;
  TEMPLATES.push({root:r,type:t,v,label:NAMES[r]+t.suf, tones:t.iv.map(i=>(r+i)%12)});
}
let binPc=null, binW=null;
function prepareBins(nBins, sr, fftSize){
  binPc=new Int8Array(nBins).fill(-1); binW=new Float32Array(nBins);
  for(let k=1;k<nBins;k++){
    const f=k*sr/fftSize; if(f<75||f>1400) continue;
    const m=freqToMidiF(f), mr=Math.round(m);
    if(Math.abs(m-mr)>0.35) continue;
    binPc[k]=((mr%12)+12)%12;
    binW[k]= f<300 ? 0.8 : 1;
  }
}
function chromaFromSpectrum(db){
  const c=new Float32Array(12);
  for(let k=0;k<db.length;k++){ const pc=binPc[k]; if(pc<0) continue; const a=Math.pow(10,db[k]/20); c[pc]+=a*a*binW[k]; }
  let mx=0; for(let i=0;i<12;i++){ c[i]=Math.sqrt(c[i]); if(c[i]>mx) mx=c[i]; }
  if(mx>0) for(let i=0;i<12;i++) c[i]/=mx;
  return c;
}
function matchChord(c){
  let n=0; for(const x of c) n+=x*x; n=Math.sqrt(n)||1;
  let best=null, bs=-1, second=-1;
  for(const t of TEMPLATES){
    let s=0; for(let k=0;k<12;k++) s+=c[k]*t.v[k];
    s=s/n*t.type.w;
    if(s>bs){ second=bs; bs=s; best=t; } else if(s>second) second=s;
  }
  const active=c.reduce((a,x)=>a+(x>0.45?1:0),0);
  return {chord:best, score:bs, margin:bs-second, active};
}
