// Local coordinates are centered on a 400-unit gift. Never clear the sky below it.
function drawGift(ctx,w,h,t,reduce=false){
  if(t>=4.35 || w<=0 || h<=0)return;
  const phase=(a,b)=>{
    const x=Math.max(0,Math.min(1,(t-a)/(b-a)));
    return x*x*(3-2*x);
  };
  const gradient=(x,y,u,v,...colors)=>{
    const g=ctx.createLinearGradient(x,y,u,v);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
    return g;
  };
  function shape(color,start,...segments){
    ctx.beginPath();ctx.moveTo(...start);
    for(const seg of segments){
      if(seg.length===2)ctx.lineTo(...seg);
      else if(seg.length===4)ctx.quadraticCurveTo(...seg);
      else ctx.bezierCurveTo(...seg);
    }
    ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function rim(a,b,color){
    ctx.beginPath();ctx.rect(-a,-a,2*a,2*a);ctx.rect(-b,-b,2*b,2*b);
    ctx.fillStyle=color;ctx.fill('evenodd');
  }
  function glitter(x,y,r){
    ctx.save();ctx.translate(x,y);ctx.scale(r,r);
    shape('#fffee1',[0,-1],[.09,-.11,.8,0],[.09,.11,0,1],[-.09,.11,-.8,0],[-.09,-.11,0,-1]);
    ctx.restore();
  }
  function wrapping(){
    ctx.fillStyle=gradient(-180,-200,133,200,'#ff5148','#ed1536','#b10730','#93092c');
    ctx.fillRect(-200,-200,400,400);
    ctx.lineWidth=1.7;
    ctx.strokeStyle='#fff1c88c';
    ctx.beginPath();
    for(let y=-165;y<=165;y+=66){
      for(let x=-165;x<=165;x+=66){
        ctx.save();ctx.translate(x,y);
        ctx.rotate((x+y)/124);
        for(let j=0;j<6;j++){
          ctx.moveTo(0,0);ctx.lineTo(0,18);
          ctx.moveTo(-5,13);ctx.lineTo(0,8);ctx.lineTo(5,13);
          ctx.rotate(Math.PI/3);
        }
        ctx.restore();
      }
    }
    ctx.stroke();
    for(let x=-132;x<=132;x+=66)for(let y=-132;y<=132;y+=66)glitter(x,y,6);
    rim(200,196,gradient(-200,-200,200,200,'#ffbf9e','#ff6f60','#77102d'));
    rim(190,189,'#ffcc818f');
    rim(186,185,'#ffcc818f');
  }
  const gold=['#b76013','#ffbb31','#fff6ac','#ffce4b','#db7714'];
  // The knot loosens before the two satin loops pull through in opposite directions.
  function bow(){
    const release=reduce?0:phase(.55,1.49);
    const slip=reduce?0:phase(1.25,2.1);
    if(slip>=1)return;
    for(let i=0;i<4;i++){
      ctx.save();ctx.rotate(i*Math.PI/2);
      const pull=slip*(i%2?396:340);
      ctx.translate(pull,slip*57);ctx.rotate(-slip*.52);
      if(!reduce)ctx.globalAlpha*=1-phase(1.84,2.08);
      ctx.fillStyle='#57031a70';ctx.fillRect(0,-19,200,49);
      ctx.fillStyle=gradient(0,-25,0,25,...gold);
      ctx.fillRect(0,-25,200,50);
      ctx.fillStyle='#fffac6';ctx.fillRect(0,-22,200,1.4);ctx.fillRect(0,20,200,1.4);
      ctx.restore();
    }
    ctx.save();ctx.rotate(-.13);
    for(let side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      ctx.translate(334*slip,-44*slip);
      ctx.rotate(-release*.34-slip*.8);
      if(!reduce)ctx.globalAlpha*=1-phase(1.71,2.08);
      // Swallowtail ends uncurl and lengthen as the bow comes undone.
      ctx.save();ctx.scale(1+.48*release,1-.29*release);
      shape('#5e001f70',[0,13],[55,10,59,109,131,95],[98,116],[101,146],[38,137,45,67,0,33]);
      shape(gradient(40,34,94,117,...gold),[0,6],[67,7,57,101,134,86],[105,104],[104,137],[36,124,44,61,0,26]);
      shape('#fff2a6',[6,12],[69,14,52,99,128,89],[123,92],[54,102,60,22,6,12]);
      ctx.restore();
      if(release<1){
        ctx.scale(1-release,1-.82*release);
        shape('#61011f77',[0,16],[67,-47,165,-80,149,15],[142,70,46,43,0,29]);
        shape(gradient(65,-29,78,38,'#813409','#c56b0d','#ffcf51'),[0,2],[92,-73,166,-96,145,4],[135,60,59,24,0,19]);
        shape(gradient(8,0,147,-34,...gold),[0,-9],[74,-70,146,-99,148,-15],[119,-39,103,29,0,13]);
        shape('#fff6af',[7,-10],[84,-67,137,-87,145,-23],[128,-85,75,-56,7,-10]);
        shape('#fff0a6',[23,18],[86,9,112,62,143,-1],[132,64,83,23,23,18]);
        glitter(83,-44,10+4*Math.sin(t*8));
      }
      ctx.restore();
    }
    if(release<1){
      ctx.rotate(.4*release);ctx.scale(1-release,1-release*.91);
      shape(gradient(-30,0,32,4,...gold),[-27,-23],[0,-34,27,-23],[33,0,23,27],[1,34,-25,23],[-32,0,-27,-23]);
      glitter(-9,-18,13);
    }
    ctx.restore();
  }

  const size=.7*Math.min(w,h)/400;
  const lift=reduce?0:phase(2.1,3.45);
  const zoom=reduce?0:phase(3.45,4.35);
  // A hollow frame leaves the same star field visible at every zoom level.
  const k=size/(1-zoom*(1-140*size/Math.hypot(w,h)));
  ctx.save();ctx.translate(w/2,h/2);ctx.scale(k,k);ctx.rotate(-.045);
  if(reduce)ctx.globalAlpha*=1-phase(2,3.4);
  if(lift>0){
    rim(194,186,gradient(-194,-194,194,194,'#ffd988','#fff4cf','#e45743'));
    for(let i=0;i<4;i++){
      shape(gradient(0,-186,0,-153,'#9a1332','#460f34','#18325c','#55dcec'),[-186,-186],[186,-186],[153,-153],[-153,-153]);
      ctx.rotate(Math.PI/2);
    }
    rim(153,150,'#acfeff');
    rim(150,146,'#55dcec6b');
    for(let i=0;i<4;i++){
      glitter(150,87*Math.sin(t*3+i),10);ctx.rotate(Math.PI/2);
    }
  }
  if(lift<1){
    const rise=reduce?0:phase(2.1,2.59);
    const exit=reduce?0:phase(2.43,3.45);
    const travel=440+h/(2*size);
    ctx.translate(-45*rise-116*exit,-18*rise-travel*exit);
    ctx.rotate(-.1*rise-.56*exit);ctx.scale(1+.15*rise,1+.15*rise);
    ctx.fillStyle='#02041170';ctx.fillRect(-192+26*rise,-186+42*rise,400,400);
    ctx.fillStyle='#800522';ctx.fillRect(-200,-194,400,404);
    wrapping();bow();
  }
  ctx.restore();
}
