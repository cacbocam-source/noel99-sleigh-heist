// Seven tiny parcel sprites, one for each second of the cover.
function drawMarkers(ctx,w,h,progress,reduce=false) {
  const papers=[
    ["#f13546","#941236","#ff9780"], ["#09b99e","#086476","#78fff1"],
    ["#ffae28","#be4814","#ffeb85"], ["#5285f9","#283c9b","#94dcff"],
    ["#f4579a","#9d225f","#ffb9da"], ["#16b873","#086457","#95ffc5"],
    ["#f13546","#941236","#ff9780"]
  ];
  const slot=w/papers.length, unit=Math.min(slot/20,h/19);
  if (unit<=0) return;
  const seconds=Math.max(0,Math.min(1,progress))*papers.length;
  ctx.save();
  for (let i=0;i<papers.length;i++) {
    const age=seconds-i, lit=age>0;
    const hop=reduce || !lit || age>=0.42 ? 0 : Math.sin(Math.PI*age/0.42);
    const left=slot*(i+0.5)-8*unit, top=h/2-(7.5+2*hop)*unit;
    // Snap shared edges to whole pixels, including during the little hop.
    const x=u=>Math.round(left+unit*u), y=v=>Math.round(top+unit*v);
    const block=(a,b,c,d,color)=>{
      ctx.fillStyle=color;
      ctx.fillRect(x(a),y(b),x(a+c)-x(a),y(b+d)-y(b));
    };
    const [paper,shade,highlight]=lit?papers[i]:["#293b59","#172540","#546581"];
    const gold=lit?"#ffd14d":"#938d80", shine=lit?"#fff4b0":"#beb6a1";
    const edge=lit?"#170f2a":"#0c182a", fold=lit?"#c97815":"#645f60";
    // Package, lid and glossy folded ribbon.
    block(1,7,14,9,edge);
    block(2,8,12,7,shade);
    block(2,9,11,5,paper);
    block(2,9,1,5,highlight);
    block(0,4,16,4,edge);
    block(1,5,14,2,paper);
    block(1,5,14,1,highlight);
    block(6,5,4,10,fold);
    block(6,5,3,9,gold);
    block(6,5,1,9,shine);
    block(6,7,4,1,fold);
    if (lit) {
      block(4,10,1,1,highlight);
      block(11,12,1,1,highlight);
    }
    // Hollow bow loops and knot.
    for (const side of [3,9]) {
      block(side,0,4,1,shine);
      block(side-1,1,2,2,gold);
      block(side+3,1,2,2,gold);
      block(side,3,4,1,gold);
    }
    block(6,2,4,3,fold);
    block(7,2,2,2,shine);
    if (hop>0.1) {
      const ray=hop>0.65?2:1;
      block(15-ray,2,2*ray+1,1,"#fff8d9");
      block(15,2-ray,1,2*ray+1,"#fff8d9");
    }
  }
  ctx.restore();
}
