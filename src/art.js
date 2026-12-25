// Shared pixel drawing primitives. Positions snap to the 480 × 320 grid.
const cream="#fff3d2",ink="#172039",gold="#ffd25c",pine="#197961";
const bulbs=["#ff585f","#ffc84d","#68f6d7","#87c8ff","#ff9add"];
function px(x,y,w,h,color){
  ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function line(x,y,u,v,color,width=1){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
  ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke();
}
function oval(x,y,w,h,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill();
}
function gleam(x,y,n,c=cream){
  px(x-n,y,n*2+1,1,c);px(x,y-n,1,n*2+1,c);px(x-1,y-1,3,3,c);
}
function glow(x,y,r,c){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,c);g.addColorStop(1,"transparent");px(x-r,y-r,2*r,2*r,g);
}
function label(t,x,y,color=cream,size=11){
  ctx.font="bold "+size+"px monospace";ctx.textAlign="center";
  ctx.lineWidth=3;ctx.strokeStyle="#101933";ctx.strokeText(t,x,y);
  ctx.fillStyle=color;ctx.fillText(t,x,y);
}
function lights(x,y,w,amount,sag=5){
  let prev=y;
  for(let i=0;i<=amount;i++){
    const X=x+i*w/amount,Y=y+Math.sin(i/amount*Math.PI)*sag;
    if(i)line(X-w/amount,prev,X,Y,"#102d3a",2);
    const color=bulbs[i%bulbs.length];
    const lit=Math.sin(tick*3+i*2)>-.55;
    px(X-1,Y,3,3,ink);px(X-2,Y+3,5,4,lit?color:"#747077");
    if(lit){glow(X,Y+5,8,color+"95");px(X,Y+3,1,2,cream);}
    prev=Y;
  }
}
function present(x,y,w,h,c){
  px(x,y,w,h,ink);px(x+1,y+1,w-2,h-2,c);px(x-1,y,w+2,4,c);
  px(x+w/2-1,y,3,h,gold);px(x+w/2-4,y-3,8,3,gold);px(x+w/2-1,y-3,2,2,c);
}
function pineTree(x,y,k,snow=false,decor=false){
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  px(-5,-20,10,22,"#633c31");
  for(let j=3;j>=0;j--){
    const top=-83+j*15;
    for(let row=0;row<8;row++){
      const half=3+row*(1.65+j*.8);
      px(-half,top+row*4,half*2,5,row===7?"#0b443e":row%3===1?"#16654e":"#117358");
      px(-half,top+row*4,3,4,snow?"#ceeaff":"#35946c");
      if(snow&&row===6)px(-half,top+row*4,half*2,4,"#e5f7ff");
    }
    if(decor){
      const w=9+j*5;
      for(let t=-w;t<=w;t+=3)px(t,top+19+Math.cos(t/w*1.55)*4,3,2,"#ddac4c");
      for(let i=0;i<=3+j;i++){
        const X=-w+2*w*i/(3+j),Y=top+13+((i+j)%2)*7;
        const col=bulbs[(i+j*2)%5];
        const bright=state.breakerFixed && Math.cos(tick*3+i*2+j)>.05;
        if(bright)glow(X,Y,10,col+"ed");
        px(X-2,Y-2,5,5,col);px(X-1,Y-2,2,1,bright?"#ffffff":"#ffdec9");
        if(bright)gleam(X,Y,3);
      }
    }
  }
  if(decor){
    if(state.breakerFixed)glow(0,-86,21,"#ffc758b0");
    gleam(0,-86,8,gold);px(-3,-89,7,7,gold);px(-1,-87,3,3,cream);
  }
  ctx.restore();
}
function deer(x,y,face=-1,walk=false,hitched=false){
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(-face,1);
  const fur=hitched?"#cf7937":"#925032",step=walk?Math.round(Math.sin(tick*9)*3):0;
  oval(0,10,15,3,"#15224538");
  for(const side of [-1,1]){
    px(7*side-2,-2,4,11+side*step,"#613733");
    px(7*side-2,8+side*step,4,3,ink);
  }
  px(-10,-7,21,12,fur);px(-8,3,15,2,"#edbb82");px(10,-9,4,5,cream);
  ctx.translate(0,Math.round(Math.sin(tick*3+x*.01)*1.5));
  px(-12,-16,10,15,fur);px(-17,-11,7,6,"#e8ae69");px(-19,-11,4,4,"#eb2743");
  px(-11,-13,2,3,ink);px(-12,-4,10,3,"#c62e36");px(-9,-3,3,4,gold);
  for(let i=0;i<2;i++){
    px(-11+7*i,-22,2,7,"#643432");px(-13+11*i,-23,2,5,"#643432");px(-13+9*i,-19,4,2,"#643432");
  }
  ctx.restore();
}
function adult(g){
  const x=Math.round(g.x),y=Math.round(g.y),c=["#ba5194","#4278c6","#5e53a8","#177f83"][g.id];
  ctx.save();ctx.translate(x,y);ctx.rotate(g.angle);
  const safe=state.safeTime>0;
  const cone=ctx.createLinearGradient(0,0,beamLength,0);
  cone.addColorStop(0,safe?"#62ffe066":"#fff09dc9");
  cone.addColorStop(1,safe?"#62ffe023":"#ffdc584d");
  ctx.fillStyle=cone;ctx.beginPath();ctx.moveTo(0,0);
  ctx.lineTo(beamLength,beamLength*beamSlope);ctx.lineTo(beamLength,-beamLength*beamSlope);
  ctx.closePath();ctx.fill();
  for(const side of [-1,1])line(0,0,beamLength,side*beamLength*beamSlope,safe?"#56e5c2":"#ffef95",1);
  px(5,-3,12,6,ink);px(15,-3,3,6,safe?"#78ffeb":cream);ctx.restore();
  const step=Math.sin(g.step*.3)*2;
  oval(x,y+13,13,4,"#0b12284a");
  px(x-7,y+8,6,6+step,ink);px(x+2,y+8,6,6-step,ink);
  px(x-8,y-6,16,16,c);px(x-9,y+5,18,3,cream);px(x-3,y-2,5,5,cream);
  px(x-8,y-21,16,16,"#482939");px(x-6,y-18,12,12,"#f1b67c");
  px(x-4,y-14,2,3,ink);px(x+2,y-14,2,3,ink);
  if(g.id%2===0){px(x-10,y-19,4,13,"#683939");px(x-5,y-25,10,5,"#683939");}
  else {px(x-4,y-10,8,2,"#673628");px(x-8,y-23,16,5,c);px(x-9,y-20,18,3,cream);}
  label(g.id%2===0?"MOM":"DAD",x,y-28,cream,9);
}
