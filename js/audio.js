"use strict";
let ctx=null, stream=null, src=null, analyser=null, tBuf=null, fBuf=null, prevDb=null, running=false;
const YIN_N=3072;

function showBanner(msg){ ui.banner.style.display=msg?"block":"none"; ui.banner.innerHTML=msg||""; }

const AMP_RX=[/mustang/i, /lt\s*-?\s*25|fender/i, /usb/i];
function isVirtual(d){ return d.deviceId==="default"||d.deviceId==="communications"; }
async function listDevices(selectId){
  const all=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="audioinput");
  ui.dev.innerHTML="";
  all.forEach((d,i)=>{ const o=document.createElement("option"); o.value=d.deviceId; o.textContent=d.label||("Input "+(i+1)+" (name hidden until you allow access)"); ui.dev.appendChild(o); });
  if(!all.length){ const o=document.createElement("option"); o.textContent="No audio inputs found"; o.value=""; ui.dev.appendChild(o); }
  if(selectId && all.some(d=>d.deviceId===selectId)) ui.dev.value=selectId;
  $("inputList").innerHTML = all.length ? all.map(d=>"<li>"+(d.label?escapeHtml(d.label):"<i>name hidden</i>")+(isVirtual(d)?" <span class='muted'>(system default)</span>":"")+"</li>").join("") : "<li>None. Your browser can't see any audio inputs.</li>";
  return all;
}
function escapeHtml(s){ return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function findAmp(devs){
  for(const rx of AMP_RX){ const m=devs.find(d=>!isVirtual(d)&&rx.test(d.label)) || devs.find(d=>rx.test(d.label)); if(m) return m; }
  return null;
}
function pickPreferred(devs){
  const amp=findAmp(devs); if(amp) return amp.deviceId;
  const saved=load("device"); if(saved && devs.some(d=>d.deviceId===saved)) return saved;
  return null;
}
async function getStream(deviceId){
  const base={echoCancellation:false,noiseSuppression:false,autoGainControl:false};
  const tries = deviceId
    ? [{...base,deviceId:{exact:deviceId},channelCount:{ideal:2}}, {...base,deviceId:{exact:deviceId}}, {deviceId:{exact:deviceId}}]
    : [{...base}, true];
  let err;
  for(const audio of tries){
    try{ return await navigator.mediaDevices.getUserMedia({audio}); }
    catch(e){ err=e; if(e.name==="NotAllowedError"||e.name==="SecurityError") break; }
  }
  throw err;
}
async function openInput(deviceId){
  if(stream) stream.getTracks().forEach(t=>t.stop());
  stream=await getStream(deviceId);
  if(!ctx){ ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}); }
  if(ctx.state==="suspended") await ctx.resume();
  if(src) src.disconnect();
  src=ctx.createMediaStreamSource(stream);
  if(!analyser){
    analyser=ctx.createAnalyser(); analyser.fftSize=8192; analyser.smoothingTimeConstant=0.35;
    analyser.minDecibels=-110; analyser.maxDecibels=-10;
    tBuf=new Float32Array(analyser.fftSize); fBuf=new Float32Array(analyser.frequencyBinCount);
    prepareBins(analyser.frequencyBinCount, ctx.sampleRate, analyser.fftSize);
  }
  src.connect(analyser);
  const track=stream.getAudioTracks()[0];
  ui.status.textContent="Listening: "+(track.label||"input")+" · "+ctx.sampleRate+" Hz";
  return track;
}
function FILE_HINT(){ return location.protocol==="file:" ? " <br>Some browsers, possibly including Dia, don't allow audio on a file opened from your disk. If this keeps happening, open <b>https://whitegunrose.github.io/rifty-rick/</b> or use the <b>Start Rifty Rick</b> launcher instead (see the Help tab)." : ""; }
function explainError(e){
  const sys=/system/i.test(e.message||"");
  if(e.name==="NotAllowedError" && sys) return "<b>macOS is blocking your browser from audio inputs.</b> Open <b>System Settings → Privacy &amp; Security → Microphone</b>, turn on your browser (<b>Dia</b> or <b>Google Chrome</b>), then quit the browser completely (⌘Q), reopen it and open this page again.";
  if(e.name==="NotAllowedError") return "<b>The browser blocked audio input for this page.</b> Click the site controls at the left of the address bar, set <b>Microphone</b> to <b>Allow</b>, then reload. Also check <b>System Settings → Privacy &amp; Security → Microphone</b> has your browser (<b>Dia</b> or <b>Google Chrome</b>) turned on."+FILE_HINT();
  if(e.name==="NotFoundError") return "<b>Your browser can't see any audio input.</b> Make sure the amp is switched on and its USB cable is in, then click <b>Refresh inputs</b>.";
  if(e.name==="NotReadableError") return "<b>The input is busy or macOS refused it.</b> Close other apps that might be using the amp (Discord, GarageBand, a DAW), check <b>System Settings → Privacy &amp; Security → Microphone</b> has your browser turned on, then click Start listening again.";
  if(e.name==="NotSupportedError") return "<b>The browser didn't allow audio input here.</b> Check <b>System Settings → Privacy &amp; Security → Microphone</b> has your browser (<b>Dia</b> or <b>Google Chrome</b>) turned on, quit the browser with ⌘Q, reopen it and try again."+FILE_HINT();
  if(e.name==="SecurityError") return "<b>The browser won't allow audio input on this page.</b>"+FILE_HINT();
  return "Couldn't open the input ("+escapeHtml(e.name||"")+"): "+escapeHtml(e.message||String(e));
}
async function start(){
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){ showBanner("<b>This browser can't read audio inputs on this page.</b>"+FILE_HINT()); return; }
    ui.status.textContent="Asking for permission…";
    await openInput(null);
    let devs=await listDevices();
    let pref=pickPreferred(devs);
    const curId=stream.getAudioTracks()[0].getSettings().deviceId;
    if(pref && pref!==curId){ await openInput(pref); }
    devs=await listDevices(pref||curId);
    const amp=findAmp(devs);
    const curLabel=stream.getAudioTracks()[0].label||"";
    const hidden=devs.length && devs.every(d=>!d.label);
    if(!amp && AMP_RX.some(rx=>rx.test(curLabel))) showBanner(hidden && location.protocol==="file:" ? "Listening to the amp (<b>"+escapeHtml(curLabel)+"</b>). This browser hides the other input names when the app is opened as a file, so for the full Input menu open <b>https://whitegunrose.github.io/rifty-rick/</b> or use the <b>Start Rifty Rick</b> launcher (see Help)." : "");
    else if(!amp) showBanner("I'm listening to <b>"+escapeHtml(stream.getAudioTracks()[0].label||"the default input")+"</b>, but I couldn't find the amp by name. Pick it from the <b>Input</b> menu at the top (it may be called <b>Mustang LT 25</b> or <b>USB Input</b>). The <b>Help</b> tab lists every input your browser can see.");
    else showBanner("");
    ui.start.textContent="Restart"; ui.start.classList.remove("primary");
    if(!running){ running=true; requestAnimationFrame(loop); }
  }catch(e){
    console.error(e);
    ui.status.textContent="Not listening";
    showBanner(explainError(e));
    try{ await listDevices(); }catch(_){}
  }
}
ui.start.onclick=()=>{ SFX.start(); start(); };
$("refreshBtn").onclick=async()=>{ if(stream) { await listDevices(ui.dev.value); const amp=findAmp([...await navigator.mediaDevices.enumerateDevices()].filter(d=>d.kind==="audioinput")); if(amp && amp.deviceId!==ui.dev.value){ ui.dev.value=amp.deviceId; ui.dev.onchange(); } } else start(); };
ui.dev.onchange=async()=>{
  if(!ui.dev.value) return;
  if(!stream){ store("device",ui.dev.value); return start(); }
  try{ await openInput(ui.dev.value); store("device",ui.dev.value); showBanner(""); if(!running){ running=true; requestAnimationFrame(loop);} }
  catch(e){ showBanner(explainError(e)); }
};
if(navigator.mediaDevices){
  navigator.mediaDevices.addEventListener?.("devicechange",async()=>{
    try{
      const devs=await listDevices(ui.dev.value);
      if(stream){ const amp=findAmp(devs); const cur=stream.getAudioTracks()[0]; const curId=cur.getSettings().deviceId;
        if(amp && amp.deviceId!==curId && !/mustang|lt\s*25|fender|usb/i.test(cur.label)){ ui.dev.value=amp.deviceId; await openInput(amp.deviceId); showBanner("Found the amp and switched to it: <b>"+escapeHtml(amp.label)+"</b>."); } }
    }catch(e){}
  });
  listDevices().catch(()=>{});
}
