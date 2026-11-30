"use strict";
const svg=document.getElementById("fretboard");
const NS="http://www.w3.org/2000/svg";
const FB={x0:104, x1:1385, y0:40, y1:250};
const fretX=[];
(function(){
  const real=f=>1-Math.pow(2,-f/12), rMax=real(FRETS);
  for(let f=0;f<=FRETS;f++){ const t=0.55*(real(f)/rMax)+0.45*(f/FRETS); fretX.push(FB.x0+t*(FB.x1-FB.x0)); }
})();
const stringY=s=>FB.y0+s*(FB.y1-FB.y0)/5;
const dotX=f=> f===0 ? FB.x0-32 : (fretX[f-1]+fretX[f])/2;
function el(tag,attrs,parent){const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); (parent||svg).appendChild(e); return e;}
const P=4, snap=v=>Math.round(v/P)*P;
function pxCircle(cx,cy,R){ let d=""; for(let y=-R;y<R;y++){ const hw=Math.max(1,Math.round(Math.sqrt(R*R-(y+0.5)*(y+0.5)))); d+="M"+(cx-hw*P)+" "+(cy+y*P)+"h"+(2*hw*P)+"v"+P+"h"+(-2*hw*P)+"z"; } return d; }
function pxRing(cx,cy,R,w){ return pxCircle(cx,cy,R)+pxCircle(cx,cy,R-w); }
const dots=[];
function drawFretboard(){
  const defs=el("defs",{});
  const pat=el("pattern",{id:"grain",width:48,height:16,patternUnits:"userSpaceOnUse"},defs);
  el("rect",{width:48,height:16,fill:"var(--wood)"},pat);
  for(const [x,y,w] of [[0,0,20],[28,4,16],[8,8,24],[36,12,12],[0,12,8]]) el("rect",{x,y,width:w,height:4,fill:"var(--wood2)"},pat);
  const top=snap(FB.y0-20), h=snap(FB.y1-FB.y0+40);
  el("rect",{x:snap(FB.x0)+P,y:top+P,width:snap(FB.x1-FB.x0),height:h,fill:"var(--c0)"});
  el("rect",{x:snap(FB.x0),y:top,width:snap(FB.x1-FB.x0),height:h,fill:"url(#grain)"});
  el("rect",{x:snap(FB.x0),y:top,width:snap(FB.x1-FB.x0),height:P,fill:"var(--c0)"});
  el("rect",{x:snap(FB.x0),y:top+h-P,width:snap(FB.x1-FB.x0),height:P,fill:"var(--c0)"});
  const midY=snap((FB.y0+FB.y1)/2);
  for(const f of [3,5,7,9,15,17,19,21]) el("path",{d:pxCircle(snap(dotX(f)),midY,2),fill:"var(--inlay)",opacity:.45});
  for(const dy of [-52,52]) el("path",{d:pxCircle(snap(dotX(12)),snap(midY+dy),2),fill:"var(--inlay)",opacity:.45});
  el("rect",{x:snap(FB.x0)-8,y:top,width:12,height:h,fill:"var(--c5)"});
  el("rect",{x:snap(FB.x0)+4,y:top,width:P,height:h,fill:"var(--c4)"});
  for(let f=1;f<=FRETS;f++){ const x=snap(fretX[f]); el("rect",{x:x-P,y:top,width:P,height:h,fill:"var(--fret)"}); el("rect",{x,y:top,width:P,height:h,fill:"var(--c4)"}); }
  for(let f=0;f<=FRETS;f++){ const t=el("text",{x:snap(dotX(f)),y:FB.y1+48,fill:[3,5,7,9,12,15,17,19,21].includes(f)?"var(--c12)":"var(--muted)","font-size":f===0?8:10,"text-anchor":"middle"}); t.textContent= f===0?"OPEN":f; }
  for(let s=0;s<6;s++){
    const y=snap(stringY(s)), th=s<2?P/2:(s<4?P:P*1.5);
    el("rect",{x:snap(FB.x0)-8,y:y-th/2,width:snap(FB.x1-FB.x0)+8,height:th,fill:s>=3?"var(--c12)":"var(--string)"});
    el("rect",{x:snap(FB.x0)-8,y:y+th/2,width:snap(FB.x1-FB.x0)+8,height:2,fill:"var(--c0)",opacity:.6});
    const t=el("text",{x:4,y:y+5,fill:"var(--muted)","font-size":10}); t.textContent=(s+1)+" "+OPEN_NAME[s];
  }
  for(let s=0;s<6;s++){ dots.push([]);
    for(let f=0;f<=FRETS;f++){
      const cx=snap(dotX(f)), cy=snap(stringY(s));
      const g=el("g",{class:"dot",opacity:0});
      const ring=el("path",{d:pxRing(cx,cy,7,2),"fill-rule":"evenodd",fill:"var(--good)",opacity:0,class:"ringblink"},g);
      el("path",{d:pxCircle(cx+P,cy+P,5),fill:"var(--c0)"},g);
      const c=el("path",{d:pxCircle(cx,cy,5),fill:"var(--accent)"},g);
      const hi=el("rect",{x:cx-8,y:cy-12,width:8,height:4,fill:"var(--c5)",opacity:.7},g);
      const t=el("text",{x:cx,y:cy+4,"font-size":8,"text-anchor":"middle",fill:"var(--c0)"},g);
      t.textContent=noteName(OPEN[s]+f);
      dots[s].push({g,c,t,ring,hi});
    }
  }
}
drawFretboard();

function renderBoard(state){
  const step=v=>Math.ceil(v*4)/4;
  for(let s=0;s<6;s++) for(let f=0;f<=FRETS;f++){
    const d=dots[s][f], m=OPEN[s]+f, pc=((m%12)+12)%12;
    let op=0, fill="var(--accent)", txt="var(--c0)", ring=0, hi=1;
    if(state.kind==="note" && m===state.midi){
      op=step(state.fade);
      if(!(state.likely && state.likely.s===s && state.likely.f===f)){ fill="var(--c7)"; hi=0; op=Math.min(op,0.75); }
    } else if(state.kind==="chord" && state.tones && state.tones.includes(pc) && f<=state.maxFret){
      op=step(state.fade); fill = pc===state.root ? "var(--accent2)" : "var(--c10)"; txt= pc===state.root ? "var(--c0)" : "var(--c5)"; hi = pc===state.root?1:0;
    }
    if(state.target && state.target.s===s && state.target.f===f){ ring=1; if(op===0){ op=1; fill="transparent"; hi=0; txt= state.hideName ? "transparent" : "var(--good)"; } }
    d.g.setAttribute("opacity",op);
    d.c.setAttribute("fill",fill);
    d.c.previousSibling.setAttribute("opacity", fill==="transparent"?0:1);
    d.hi.setAttribute("opacity",hi?0.7:0);
    d.t.setAttribute("fill",txt);
    d.ring.setAttribute("opacity",ring);
  }
}

let handPos=2;
function positionsFor(midi){ const out=[]; for(let s=0;s<6;s++){ const f=midi-OPEN[s]; if(f>=0&&f<=FRETS) out.push({s,f}); } return out; }
function likelyPosition(midi){
  const ps=positionsFor(midi); if(!ps.length) return null;
  let best=null,bs=1e9;
  for(const p of ps){
    let sc=Math.abs(p.f-handPos);
    if(p.f===0) sc = handPos<7 ? Math.max(0,handPos-3)*0.7 : 6;
    if(p.f>12) sc+=2;
    if(sc<bs){bs=sc;best=p;}
  }
  return best;
}
