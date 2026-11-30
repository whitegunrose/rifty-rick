"use strict";
const metro={on:false,start:0,nextBeat:0,beat:0,timer:null,beats:[]};
const hits=[];
function bpm(){ return Math.max(30,Math.min(240,+$("bpm").value||70)); }
function latencyComp(){ const v=+$("latency").value; const auto= ctx ? ((ctx.outputLatency||0)+(ctx.baseLatency||0)+0.02) : 0.03; return auto+v/1000; }
function updLatTxt(){ const v=+$("latency").value; $("latencyTxt").textContent= v===0?"auto":(v>0?"+":"")+v+" ms"; store("lat",v); }
if(load("lat")) $("latency").value=load("lat");
$("latency").oninput=updLatTxt; updLatTxt();
function click(t,accent){
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.frequency.value=accent?1600:1000; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(accent?0.6:0.35,t+0.002); g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+0.06);
}
function scheduler(){
  const spb=60/bpm(), bpb=Math.max(1,+$("beats").value||4);
  while(metro.nextBeat<ctx.currentTime+0.15){
    click(metro.nextBeat, metro.beat%bpb===0); metro.beats.push(metro.nextBeat);
    if(metro.beats.length>64) metro.beats.shift();
    metro.nextBeat+=spb; metro.beat++;
  }
}
$("metroBtn").onclick=()=>{
  if(!ctx){ showBanner("Click <b>Start listening</b> first."); return; }
  metro.on=!metro.on;
  if(metro.on){ metro.beat=0; metro.beats=[]; metro.nextBeat=ctx.currentTime+0.1; metro.timer=setInterval(scheduler,25); scheduler(); $("metroBtn").textContent="Stop metronome"; $("metroBtn").classList.add("on"); }
  else { clearInterval(metro.timer); $("metroBtn").textContent="Start metronome"; $("metroBtn").classList.remove("on"); }
};
$("clearHits").onclick=()=>{ hits.length=0; updateRhythmStats(); };
function registerOnset(t){
  const tc=t-latencyComp();
  let off=null;
  if(metro.on && metro.beats.length){
    const spb=60/bpm(); let best=null;
    for(const b of metro.beats){ const d=tc-b; if(best===null||Math.abs(d)<Math.abs(best)) best=d; }
    if(best!==null && Math.abs(best)<=spb/2) off=best;
  }
  hits.push({t:tc,off}); if(hits.length>200) hits.shift();
  updateRhythmStats();
}
function updateRhythmStats(){
  const withOff=hits.filter(h=>h.off!==null).slice(-16);
  const fmt=o=>{ const ms=Math.round(o*1000); return Math.abs(ms)<=10?"on beat":(ms<0?(-ms)+" ms early":ms+" ms late"); };
  $("stLast").textContent= withOff.length ? fmt(withOff[withOff.length-1].off) : (hits.length?"hit":"–");
  $("stAvg").textContent= withOff.length ? fmt(withOff.reduce((a,h)=>a+h.off,0)/withOff.length) : "–";
  $("stOn").textContent= withOff.length ? Math.round(100*withOff.filter(h=>Math.abs(h.off)<=0.04).length/withOff.length)+"%" : "–";
  const recent=hits.slice(-9); const iois=[];
  for(let i=1;i<recent.length;i++){ const d=recent[i].t-recent[i-1].t; if(d>0.2&&d<2) iois.push(d); }
  if(iois.length>=3){ let b=60/median(iois); while(b<50) b*=2; while(b>200) b/=2; $("stTempo").textContent=Math.round(b)+" BPM"; } else $("stTempo").textContent="–";
}
const tl=$("timeline"), tctx=tl.getContext("2d");
function sizeTimeline(){ const r=tl.getBoundingClientRect(); if(r.width>0){ tl.width=Math.round(r.width*devicePixelRatio); tl.height=Math.round(140*devicePixelRatio); } }
window.addEventListener("resize",sizeTimeline);
function drawTimeline(){
  if(!$("tab-rhythm").classList.contains("active")) return;
  const W=tl.width,H=tl.height,span=4,now=ctx.currentTime-latencyComp(),x=t=>W-(now-t)/span*W+ -W*0.15;
  tctx.clearRect(0,0,W,H);
  const cs=getComputedStyle(document.documentElement);
  const nowX=x(now);
  tctx.fillStyle=cs.getPropertyValue("--line"); tctx.fillRect(nowX,0,2,H);
  if(metro.on){ const bpb=Math.max(1,+$("beats").value||4); const spb=60/bpm();
    for(const b of metro.beats){ const bx=x(b); if(bx<0||bx>W) continue; const idx=Math.round((b-metro.beats[0])/spb)+ (metro.beat-metro.beats.length);
      tctx.fillStyle=cs.getPropertyValue(idx%bpb===0?"--accent":"--muted"); const w=4*devicePixelRatio, sx=Math.round(bx/w)*w; for(let y=H*0.1;y<H*0.9;y+=3*w) tctx.fillRect(sx-w/2,y,w,2*w); } }
  for(const h of hits){ const hx=x(h.t); if(hx<-20||hx>W) continue;
    let col="--accent2"; if(h.off!==null){ const a=Math.abs(h.off); col= a<=0.04?"--good":a<=0.09?"--warn":"--bad"; }
    const q=8*devicePixelRatio, sx=Math.round(hx/q)*q; tctx.fillStyle="#0d0b17"; tctx.fillRect(sx-q+4,H/2-q+4,2*q,2*q); tctx.fillStyle=cs.getPropertyValue(col); tctx.fillRect(sx-q,H/2-q,2*q,2*q); }
}
