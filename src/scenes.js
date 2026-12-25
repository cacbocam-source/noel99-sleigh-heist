function drawPlayer(x, y, brush = ctx) {
  const stride = brush===ctx && state.player.moving ? Math.round(Math.sin(tick*16)*2) : 0;
  brush.fillStyle = "rgba(0,0,0,0.35)";
  brush.fillRect(x - 8, y + 8, 16, 5);
  brush.fillStyle = state.player.turbo ? "#f7c948" : "#dc2626";
  brush.fillRect(x - 7, y - 4, 14, 14);
  brush.fillStyle = "#fde68a";
  brush.fillRect(x - 5, y - 13, 10, 9);
  brush.fillStyle = "#dc2626";
  brush.fillRect(x - 6, y - 18, 12, 5);
  brush.fillStyle = "#fff";
  brush.fillRect(x - 6, y - 14, 12, 2);
  brush.fillRect(x + 4, y - 20, 4, 4);
  brush.fillRect(x - 7, y + 6, 14, 2);
  brush.fillStyle = "#251923";
  brush.fillRect(x - 3, y - 10, 2, 2);
  brush.fillRect(x + 2, y - 10, 2, 2);
  brush.fillRect(x - 7, y + 2, 14, 3);
  brush.fillRect(x - 7, y + 10 + stride, 5, 3);
  brush.fillRect(x + 2, y + 10 - stride, 5, 3);
  brush.fillStyle = "#ffda5f"; brush.fillRect(x - 2, y + 2, 4, 3);
}

function drawArrow(x, y, label) {
  const bob = Math.sin(tick * 6) * 3;
  ctx.fillStyle = "#f7c948";
  ctx.fillRect(x - 4, y - 12 + bob, 8, 6);
  ctx.fillRect(x - 2, y - 6 + bob, 4, 4);
  if (label) {
    ctx.fillStyle = "#fff";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#101a30";
    ctx.strokeText(label, x, y - 16 + bob);
    ctx.fillText(label, x, y - 16 + bob);
  }
}

function sideDoor(right,name){
  const x=right?456:0;
  px(x,136,24,61,ink);px(x+3,139,18,55,"#824125");
  px(x+5,142,14,47,"#ffba64");px(x+7,143,10,43,"#ffeba4");
  label(right?name+" →":"← "+name,right?439:37,130);
}
function verticalDoor(x,up,name){
  const y=up?0:H-24;
  px(x-34,y,68,24,ink);px(x-30,y+3,60,18,"#905136");
  px(x-27,y+6,54,12,"#ffcd78");label(up?"↑ "+name:name+" ↓",x,up?37:H-30);
}
const scenes={
  [ROOMS.LIVING]:livingRoom,[ROOMS.KITCHEN]:kitchen,[ROOMS.YARD]:yard,
  [ROOMS.PADDOCK]:paddock,[ROOMS.ROOF]:roof
};
function render(){
  ctx.clearRect(0,0,W,H);
  scenes[state.room]();
  for(const g of state.guards[state.room]||[])adult(g);
  const p=state.player;
  if(state.exposure>0)label("!",p.x,p.y-25,gold,16);
  drawPlayer(Math.round(p.x),Math.round(p.y));
  renderEasterEggBlips();
  if([ROOMS.YARD,ROOMS.PADDOCK,ROOMS.ROOF].includes(state.room))snowfall();
}
