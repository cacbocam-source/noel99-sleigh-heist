function winterSky(height){
  for(let i=0;i<10;i++)px(0,i*height/10,W,height/10+1,"rgb("+(14+2*i)+","+(24+6*i)+","+(64+8*i)+")");
  for(let i=0;i<46;i++){
    const x=i*73%478, y=i*119%(height-4);
    if(i%6===0 && Math.sin(tick*2+i)>0)gleam(x,y,2);
    else px(x,y,1,1,"#aeceff");
  }
  glow(71,36,47,"#fff3ab75");oval(71,36,17,17,"#ffe9ae");
  for(let i=0;i<23;i++){
    const x=i*22,y=height-16-(i*29%31);
    px(x,y,21,70,"#101f40");px(x,y,21,3,"#b4dfff");
    for(let j=0;j<3;j++)for(let n=0;n<4;n++)
      if((i+j*7+n*3)%4)px(x+3+j*6,y+6+n*9,3,5,(i+n)%3?"#ffca68":"#5980ab");
  }
}
function snowfield(){
  winterSky(74);
  px(0,53,W,267,"#82a8cf");px(10,56,460,254,"#c8e4f6");
  for(let i=0;i<51;i++){
    const x=17+i*59%428,y=61+(i*23)%239;
    px(x,y,6+i%13,2,"#a8cce9");px(x+4,y-2,8,2,"#effbff");
  }
  for(const x of [12,448]){
    for(const y of [97,257,304])pineTree(x+9,y,.62,true);
  }
  px(0,305,W,15,"#385174");px(0,305,W,3,"#fff");
  for(let i=0;i<=20;i++){px(i*24,300,5,20,"#795149");px(i*24-1,299,7,4,cream);}
  lights(0,304,480,24,2);
  for(const f of state.footprints) {
    ctx.globalAlpha=Math.max(0,1-(elapsed-f.time)/2.3);
    oval(f.x+3*f.side,f.y+9,2,4,"#719fc6");
  }
  ctx.globalAlpha=1;
}
function ladder(x,y){
  px(x-16,y,32,50,"#233754");
  for(const d of [-16,12]){px(x+d,y-2,5,53,"#b16b38");px(x+d,y-2,2,52,gold);}
  for(let i=0;i<5;i++)px(x-13,y+i*10+1,26,4,"#eab471");
}
function yard(){
  snowfield();
  for(const X of [135,190,292,348])pineTree(X,61,.58,true);
  px(56,48,53,33,ink);px(61,51,43,26,"#42627b");px(67,54,10,20,"#22415d");
  for(let i=0;i<4;i++)px(67,56+5*i,10,1,"#92bfd5");
  const beacon=state.beaconLit?gold:"#fa5059";
  px(82,45,15,18,beacon);px(80,62,19,5,ink);glow(89,53,16+7*Math.sin(tick*5),beacon+"ba");
  if(state.breakerFixed && !state.beaconLit)drawArrow(85,39,"BEACON");
  for(const d of state.snowdrifts){
    oval(d.x,d.y+6,27,12,"#8db0d6");
    if(d.dug){oval(d.x,d.y+4,20,8,"#7195c4");continue;}
    oval(d.x,d.y,25,14,"#f7fcff");oval(d.x+4,d.y+3,19,9,"#e6f4fc");
    drawArrow(d.x,d.y-8,"DIG");
  }
  for(const g of state.gremlins){
    const y=g.y+Math.abs(Math.sin(tick*6))*3;
    if(g.frozen>0){px(g.x-12,y-15,24,26,"#579ee0");gleam(g.x,y-2,8);continue;}
    px(g.x-8,y-10,17,17,"#1d715c");px(g.x-12,y-12,24,5,"#1d715c");
    px(g.x-7,y-15,14,5,"#b32148");px(g.x-5,y-19,9,4,"#d6454b");
    px(g.x-5,y-6,3,3,gold);px(g.x+3,y-6,3,3,gold);
    px(g.x-8,y+6,5,4,ink);px(g.x+4,y+6,5,4,ink);
  }
  state.projectiles.forEach(p=>{ oval(p.x,p.y,5,5,"#70aacc");oval(p.x,p.y-1,4,4,"#fff"); });
  // Two roaming scouts, separate from the three deer in the paddock.
  for(let i=0;i<2;i++){
    const t=tick*.5+i*Math.PI;
    deer(246+139*Math.sin(t),265-i*19+6*Math.sin(t*2),Math.sign(Math.cos(t))||1,true);
  }
  verticalDoor(240,true,"HOUSE");sideDoor(true,"DEER");
  ladder(400,5);label("↑ ROOF",400,69,state.ready?gold:cream,12);
  if(state.ready)gleam(425,37,6,gold);
}
function paddock(){
  snowfield();
  for(let x=55;x<450;x+=55)pineTree(x,64,.6,true);
  px(29,110,110,112,"#6cc7a7");px(32,113,104,106,"#9be2b2");
  for(let i=0;i<6;i++)px(36+i*18,115,8,3,"#f0ffce");
  label("SLEIGH HITCH",85,105);
  for(const c of state.carrots){px(c.x-6,c.y-3,12,6,"#ef6813");px(c.x+4,c.y-6,5,5,pine);}
  for(const d of state.reindeer)deer(d.x,d.y,-1,!d.hitched, d.hitched);
  sideDoor(false,"YARD");
}
function snowfall(){
  for(const f of state.snowflakes){
    px(f.x,f.y,f.s,f.s,"#ffffffd0");
    if(f.s>2.7)px(f.x-f.s*.5,f.y+1,5,1,"#ffffffad");
  }
}
function roof(){
  winterSky(116);
  px(0,99,W,221,"#472537");
  for(let i=0;i<12;i++)for(let j=-1;j<14;j++){
    const x=j*36+(i%2)*18,y=100+i*18;
    px(x,y,35,16,i%2?"#823e47":"#91454b");px(x,y,35,3,"#b86660");
    if((i*6+j*7)%5===0)px(x,y,34,5,"#e3f1ff");
  }
  px(0,96,W,10,cream);px(0,297,W,23,"#adcde5");lights(4,300,470,31,4);
  for(const x of [37,388]){
    px(x,68,43,58,"#77333b");px(x-5,64,53,11,cream);
    for(let i=0;i<6;i++)px(x+3,80+7*i,37,2,"#b05950");
    steam(x+14,60,2);steam(x+27,56,3);
  }
  for(let i=0;i<state.deerHitched;i++)deer(307+i*36,162,1,false,true);
  oval(233,195,73,7,"#311a304f");
  const y=153+Math.round(Math.sin(tick*2)*2);
  for(let i=0;i<3;i++)present(182+i*20,y-20-(i%2)*12,21,25,[pine,"#444fb3","#ab3863"][i]);
  px(174,y-25,12,52,"#a92340");px(177,y-25,7,48,"#f14442");
  px(181,y,92,29,"#b81737");px(187,y+5,80,18,"#e73438");
  px(182,y-2,93,5,gold);px(270,y-9,8,31,gold);px(274,y-16,11,9,gold);
  for(const x of [194,253])px(x,y+27,5,9,gold);
  px(171,y+34,104,4,gold);px(273,y+30,9,4,gold);px(280,y+24,5,7,gold);
  gleam(224,y+14,7,gold);drawArrow(239,126,"BOARD SLEIGH");
  ladder(400,270);label("YARD ↓",400,258);
}
