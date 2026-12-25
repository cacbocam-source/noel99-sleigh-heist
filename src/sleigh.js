// Local simulation. No external tracking feeds, personal information or device location.
const sleigh=(()=>{
  const panel=document.getElementById("bridge");
  const screen=document.getElementById("radar").getContext("2d");
  const launchButton=document.getElementById("launch-sleigh");
  const back=document.getElementById("leave-sleigh");
  const route=[[99,57,"NORTH POLE"],[144,91,"NUUK"],[103,148,"MONTRÉAL"],[78,179,"HOME"]];
  const duration=5;
  function reset(){panel.hidden=true;back.disabled=false;launchButton.disabled=true;}
  function board(){
    if(!running||state.room!==ROOMS.ROOF||state.cockpit)return;
    state.cockpit=state.boarded=true;
    resetControls();panel.hidden=false;back.disabled=false;
    launchButton.disabled=!state.ready;
    launchButton.textContent=state.ready?"A · LAUNCH":"CHECKLIST OPEN";
    toastEl.classList.remove("show");roomLabel.textContent="SLEIGH 01";
    draw();
  }
  function exit(){
    if(!state.cockpit||state.flight)return;
    reset();resetControls();state.cockpit=false;
    roomLabel.textContent=state.room;
  }
  function launch(){
    if(!state.cockpit||!state.ready||state.flight)return;
    state.flight=.001;
    launchButton.disabled=back.disabled=true;
    launchButton.textContent="IN FLIGHT";
    resetControls();
  }
  function advance(dt){
    state.flight+=dt;
    draw();
    if(state.flight>=duration){
      reset();state.cockpit=false;
      triggerWin();
    }
  }
  function draw(){
    const c=screen, mint="#75ffc6",ice="#acf1ff";
    const text=(s,x,y,col=ice,size=13)=>{
      c.fillStyle=col;c.font="bold "+size+"px monospace";c.textAlign="left";c.fillText(s,x,y);
    };
    c.fillStyle="#061b28";c.fillRect(0,0,420,224);
    text("✦  NORTH POLE  /  SLEIGH 01",10,19,cream,15);
    text("SIMULATION",330,18,"#67bece",12);
    c.save();c.translate(104,123);
    c.beginPath();c.arc(0,0,91,0,Math.PI*2);c.clip();
    c.fillStyle="#07343d";c.fillRect(-92,-92,184,184);
    c.strokeStyle="#18605e";c.lineWidth=1;
    for(let x=-90;x<=90;x+=15){
      c.beginPath();c.moveTo(x,-92);c.lineTo(x,92);c.moveTo(-92,x);c.lineTo(92,x);c.stroke();
    }
    for(const r of [30,60,90]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();}
    c.save();c.rotate(tick*1.6);
    c.beginPath();c.moveTo(0,0);c.arc(0,0,91,-.63,0);c.closePath();
    c.fillStyle="#48f8b526";c.fill();c.strokeStyle="#70edbd";c.beginPath();c.moveTo(0,0);c.lineTo(91,0);c.stroke();
    c.restore();c.restore();
    const t=Math.max(0,Math.min(1,(state.flight-.6)/3.8));
    const leg=Math.min(2,Math.floor(t*3)),pct=t*3-leg;
    const a=route[leg],b=route[leg+1];
    const x=a[0]+(b[0]-a[0])*pct,y=a[1]+(b[1]-a[1])*pct;
    c.strokeStyle="#6f908f";c.lineWidth=2;c.beginPath();
    route.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.stroke();
    c.strokeStyle=mint;c.beginPath();c.moveTo(...route[0].slice(0,2));
    for(let i=1;i<=leg;i++)c.lineTo(route[i][0],route[i][1]);c.lineTo(x,y);c.stroke();
    route.forEach(([u,v,name],i)=>{
      c.fillStyle=i<=leg?mint:ice;c.fillRect(u-3,v-3,6,6);
      text(name,i===1?u-42:u+8,v-5,cream,11);
    });
    c.fillStyle=gold;c.beginPath();c.arc(x,y,5+Math.sin(tick*6),0,Math.PI*2);c.fill();
    const systems=[
      ["BEACON",state.beaconLit],["COOKIES",state.cookiesPlated],
      ["PARTS  "+state.partsFound+"/3",state.partsFound===3],["DEER   "+state.deerHitched+"/3",state.deerHitched===3]
    ];
    text(state.flight?"SANTA TRACKER":"FLIGHT CHECK",214,49,mint,17);
    systems.forEach(([name,ready],i)=>{
      text(name,215,75+i*22,cream,14);
      text(ready?"OK":"WAIT",363,75+i*22,ready?mint:gold,14);
    });
    c.fillStyle="#247780";c.fillRect(214,152,193,1);
    const status=state.flight ? t===1?"ARRIVED · HOME":"NEXT · "+b[2] : state.ready?"CLEARED TO FLY":"RETURN TO YARD";
    text(status,214,176,gold,14);
    text("ALT "+Math.round(Math.sin(t*Math.PI)*9600)+" FT",214,197,ice,12);
    text("SPD "+Math.round(Math.sin(t*Math.PI)*835)+" KT",316,197,ice,12);
    text("ROUTE  "+Math.round(t*100)+"%",214,216,mint,12);
  }
  back.addEventListener("click",exit);
  launchButton.addEventListener("click",launch);
  return {reset,board,launch,exit,advance,draw};
})();
