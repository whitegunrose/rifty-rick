"use strict";
const SPRITE=[
"........................kkkk....",
"..kkkk.................khhhhk...",
".kbbbbk...............khhqhk....",
".kbbbbbk.............khhhhk.....",
"..kbbbbbkkkkkkkkkkkkkhhqhk......",
"..kbwwbbsnsnsfnsnsfnsnsfhhk.....",
"..kbwwbbsnsnsfnsnsfnsnsfhk......",
"..kbbbbbkkkkkkkkkkkkkkkkk.......",
".kbbobbbbk......................",
"kbbbbbbbbk......................",
"kbbbbbbbbk......................",
".kkkkkkkk.......................",
];
const SPRITE_COL={k:"#0d0b17",b:"#ff6b2c",w:"#f3ead2",o:"#ffb627",s:"#c7c9d9",n:"#7a4521",f:"#ffe14d",h:"#55301a",q:"#c7c9d9"};
function drawSprite(cv,rows,cols){
  const c=cv.getContext("2d"), p=cv.width/rows[0].length;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{ if(cols[ch]){ c.fillStyle=cols[ch]; c.fillRect(x*p,y*p,p,p);} }));
}
drawSprite($("sprite"),SPRITE,SPRITE_COL);
$("appName").innerHTML=APP_NAME.replace(/^(\S+)\s+(.*)$/,"$1 <span>$2</span>");
document.title=APP_NAME;
