// Each doorway fires only on an outward step. Arrivals are inside the next room.
const exits = {
  [ROOMS.LIVING]: [
    ["left",165,39,ROOMS.KITCHEN,414,165],
    ["down",240,44,ROOMS.YARD,240,86]
  ],
  [ROOMS.KITCHEN]: [["right",165,39,ROOMS.LIVING,66,165]],
  [ROOMS.YARD]: [
    ["up",240,40,ROOMS.LIVING,240,252],
    ["right",165,39,ROOMS.PADDOCK,65,165],
    ["up",400,34,ROOMS.ROOF,400,253]
  ],
  [ROOMS.ROOF]: [["down",400,38,ROOMS.YARD,400,86]],
  [ROOMS.PADDOCK]: [["left",165,39,ROOMS.YARD,414,165]]
};
function walkThrough(mx,my){
  const p = state.player;
  const edge = {
    up:my<0 && p.y<=55, down:my>0 && p.y>=283,
    left:mx<0 && p.x<=35, right:mx>0 && p.x>=445
  };
  for(const [dir,center,radius,room,x,y] of exits[state.room]){
    const along = dir==="up"||dir==="down" ? p.x : p.y;
    if(!edge[dir] || Math.abs(along-center)>radius) continue;
    state.room=room;
    p.x=x; p.y=y;
    state.safeTime=Math.max(1.4,state.safeTime);
    state.footprints=[];
    state.exposure=0;
    activeEggBlip=null;
    roomLabel.textContent=room;
    toastEl.classList.remove("show");
    beep(300,0.06);
    return true;
  }
  return false;
}
function preparePatrols(){
  // A separate stream per adult makes each route repeatable for a given game seed.
  function guard(id,x,y,angle,zone){
    let bits=(seed ^ Math.imul(id+1,0x9e3779b9))>>>0;
    const roll=()=>{
      bits=(Math.imul(bits,1664525)+1013904223)>>>0;
      return bits/4294967296;
    };
    const adult={id,x,y,angle,zone,roll,wait:0,step:0};
    pickDestination(adult);
    return adult;
  }
  return {
    [ROOMS.LIVING]:[guard(0,96,130,0,[72,401,98,178]),guard(1,375,228,Math.PI,[78,412,176,254])],
    [ROOMS.YARD]:[guard(2,95,168,0,[53,415,90,181]),guard(3,370,242,Math.PI,[62,403,186,269])]
  };
}
function pickDestination(g){
  const [left,right,top,bottom]=g.zone;
  // Alternate halves of the room, varying both the destination and the bearing.
  const central=(left+right)/2;
  const towardsRight=g.x<central;
  g.tx=central+(towardsRight?1:-1)*(0.16+g.roll()*0.84)*(right-left)/2;
  g.ty=top+(bottom-top)*g.roll();
  g.speed=32+g.roll()*23;
  g.sway=(g.roll()-.5)*0.65;
  g.phase=g.roll()*Math.PI*2;
}
const beamLength=82, beamSlope=.32;
function inBeam(g,p){
  const dx=p.x-g.x,dy=p.y-g.y;
  const c=Math.cos(g.angle),s=Math.sin(g.angle);
  const ahead=dx*c+dy*s;
  return ahead>0 && ahead<beamLength && Math.abs(dy*c-dx*s)<ahead*beamSlope;
}
function movePatrols(dt){
  state.safeTime=Math.max(0,state.safeTime-dt);
  const guards=state.guards[state.room];
  if(!guards) return;
  let spotted=false;
  for(const g of guards){
    const dx=g.tx-g.x,dy=g.ty-g.y;
    const dist=Math.hypot(dx,dy);
    if(g.wait>0) {
      g.wait-=dt;
      g.angle+=g.sway*3*dt;
      if(g.wait<=0)pickDestination(g);
    } else if(dist<=3){
      g.wait=.4+g.roll()*.85;
    } else {
      const target=Math.atan2(dy,dx)+g.sway*Math.sin(g.step*.048+g.phase);
      const delta=Math.atan2(Math.sin(target-g.angle),Math.cos(target-g.angle));
      g.angle+=Math.max(-3.1*dt,Math.min(3.1*dt,delta));
      const stride=g.speed*dt;
      g.step+=stride;
      g.x+=dx*stride/dist;
      g.y+=dy*stride/dist;
    }
    spotted ||= inBeam(g,state.player);
  }
  state.exposure=spotted && !state.safeTime ? state.exposure+dt : 0;
  if(state.exposure>=.24) {state.exposure=0; jail.capture();}
}
function outdoorWeather(dt,moving){
  const p=state.player;
  state.wind=15+Math.sin(elapsed*.67)*21+Math.sin(elapsed*1.3)*10;
  for(const f of state.snowflakes){
    f.y+=f.s*20*dt;
    f.x+=(state.wind+Math.sin(tick+f.y*.02)*8)*f.s*dt;
    if(f.y>H){f.y=-4;f.x=Math.random()*W;}
    if(f.x>W)f.x-=W;
    if(f.x<0)f.x+=W;
  }
  const prints=state.footprints;
  while(prints.length && elapsed-prints[0].time>2.3)prints.shift();
  const last=prints.at(-1);
  if(moving && (!last||Math.hypot(last.x-p.x,last.y-p.y)>11)){
    prints.push({x:p.x,y:p.y,time:elapsed,side:last?-last.side:1});
  }
}
