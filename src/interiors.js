function wallpaper(){
  px(0,0,W,H,"#311c2b");
  for(let i=0;i<60;i++)px(i*8,0,6,69,i%2?"#5b2935":"#67313a");
  px(0,67,W,6,"#9f5e3c");px(0,69,W,2,"#dda764");
  for(let y=74;y<304;y+=16){
    for(let x=-((y-74)%32)*3;x<W;x+=96){
      px(x,y,95,15,["#83462e","#75422e","#844e31"][Math.abs((x/48+y)%3)]);
      px(x+8,y+4,34,1,"#f0aa6230");px(x+59,y+11,21,1,"#431e242b");
    }
  }
  lights(9,3,462,32,3);
}
function livingRoom(){
  wallpaper();
  px(100,111,280,137,"#481829");px(103,114,274,131,"#9d2c3c");
  for(const pad of [6,12,17]){
    ctx.strokeStyle=pad===12?"#d48748":"#ffce73";
    ctx.lineWidth=pad===12?3:1;ctx.strokeRect(100+pad,111+pad,280-2*pad,137-2*pad);
  }
  for(let i=0;i<16;i++){
    px(95,114+i*8,5,3,"#edb05c");px(380,114+i*8,5,3,"#edb05c");
    if(i<13)gleam(120+i*20,234,3,gold);
  }
  for(let n=0;n<3;n++)for(let i=0;i<5;i++){
    const x=140+i*50,y=147+n*30;
    for(let j=-3;j<=3;j++)px(x-6+Math.abs(j)*2,y+j*2,14-4*Math.abs(j),2,"#b84142");
  }
  pineTree(49,100,.94,false,true);
  present(17,89,19,16,"#cc3341");present(57,87,22,20,"#3162aa");present(39,97,15,11,pine);
  // A CRT, animated scan lines and a cabinet.
  px(86,64,60,16,"#4b2729");px(90,67,52,4,"#c37946");
  px(88,36,55,32,ink);px(92,40,40,24,"#265f91");px(134,43,5,5,gold);
  for(let y=41;y<64;y+=4)px(92,y,40,1,"#7bcce9");
  px(92,40+(tick*20)%22,40,2,"#b3ffff");label("99",112,56,"#cbffff",12);
  drawArrow(115,35,"TV");
  // The fire dims as the hearth cools.
  for(let y=22;y<81;y+=8)for(let x=194;x<284;x+=15)px(x,y,14,7,"#a04d39");
  px(188,31,103,8,"#462330");px(186,30,107,3,"#e39e59");px(211,46,58,34,ink);
  for(let x=219;x<268;x+=6){
    const height=(.6+state.hearthWarmth/240)*(15+Math.sin(x+tick*9)*10);
    px(x,76-height,5,height,"#fa5b29");px(x,76-height*.5,4,height*.5,"#ffdf60");
  }
  glow(242,71,58,"#ff8f324d");
  for(const x of [193,273]){
    px(x,38,9,15,"#dd3243");px(x,49,13,6,"#dd3243");px(x-1,37,11,4,cream);
  }
  px(206,118,68,20,"#50212a");px(206,115,68,18,"#bf7040");
  oval(237,124,18,6,cream);
  if(state.cookiesPlated){for(let i=0;i<3;i++)oval(228+i*8,123,4,3,"#ae5d20");px(257,115,8,12,cream);}
  else if(state.cookiesBaked)drawArrow(240,113,"PLATE");
  px(378,35,36,39,ink);px(380,37,32,35,"#61738a");px(387,41,18,24,ink);
  px(390,state.breakerFixed?43:54,12,9,state.breakerFixed?"#62fd90":"#ff525c");
  drawArrow(396,35,state.breakerFixed?"ON":"FUSE");
  for(const x of [161,305,337,432]){
    px(x,24,26,36,"#d1954e");px(x+2,26,22,32,"#193963");
    for(let i=0;i<7;i++)px(x+4+(i*13)%18,28+(i*9+tick*8)%27,2,2,cream);
    px(x+12,26,2,32,"#b78961");px(x,41,26,2,"#b78961");
  }
  for(const x of [24,396]){
    px(x,233,58,42,"#571c2c");px(x+4,227,50,39,"#246059");px(x+7,234,44,15,"#358278");
    px(x+14,231,15,14,"#b93549");px(x+20,232,3,12,cream);px(x+14,237,15,3,cream);
  }
  sideDoor(false,"KITCHEN");verticalDoor(240,false,"YARD");
}
function steam(x,y,offset){
  for(let i=0;i<5;i++){
    const t=(tick*.66+i*.2+offset)%1;
    px(x+Math.sin(t*8+offset)*5,y-t*22,3+t*3,3,"rgba(255,255,255,"+(.87*(1-t))+")");
  }
}
function elf(x,y,phase,carrying){
  x=Math.round(x);y=Math.round(y+Math.sin(tick*6+phase)*2);
  oval(x,y+10,13,3,"#232a4533");px(x-7,y+6,5,6,ink);px(x+2,y+6,5,6,ink);
  px(x-8,y-7,16,16,pine);px(x-8,y+2,16,3,"#bd2436");px(x-2,y+2,4,3,gold);
  px(x-10,y-14,20,4,"#d58354");px(x-6,y-18,12,13,"#ffbf86");
  px(x-4,y-13,2,3,ink);px(x+2,y-13,2,3,ink);
  for(let n=0;n<5;n++)px(x-7+n*2,y-19-2*n,14-n*2,3,pine);
  px(x-8,y-19,16,4,"#e44a45");px(x+6,y-29,4,4,gold);
  if(carrying){px(x-12,y,24,4,"#54627a");for(let n=-1;n<=1;n++)oval(x+n*7,y-2,3,3,"#d58230");}
  else px(x-13,y-3+Math.sin(tick*8)*4,6,6,cream);
}
function kitchen(){
  px(0,0,W,H,"#20354a");
  for(let j=0;j<10;j++)for(let i=0;i<17;i++)px(10+i*27,38+j*27,26,26,(i+j)%2?"#b2caca":"#d6e2d3");
  for(let x=15;x<458;x+=35){
    px(x,39,34,46,"#317374");px(x+2,42,30,38,"#448886");px(x+22,58,4,6,gold);
  }
  lights(12,1,454,32,3);
  px(14,39,452,8,"#ebbf82");
  px(68,43,85,35,"#a8653b");px(71,45,79,28,"#e8af6a");
  if(!state.hasDough){
    oval(108,62,22,9,"#b84640");oval(108,58,22,7,cream);
    for(let i=0;i<5;i++)px(93+i*6,55+i%2*3,3,3,"#86512d");
    drawArrow(110,37,"DOUGH");
  }
  px(202,41,75,45,ink);px(205,43,69,40,"#526579");
  px(211,53,56,24,"#65302d");px(215,57,48,16,Math.sin(tick*6)>0?"#ff983c":"#f57e27");
  for(let i=0;i<5;i++){px(215+i*11,46,5,4,cream);oval(220+i*10,68,4,3,"#ac5422");}
  glow(239,65,41,"#ffad4545");steam(275,51,0);
  if(state.hasDough&&!state.cookiesBaked)drawArrow(240,37,"BAKE");
  px(346,38,58,47,"#62322e");px(350,42,50,38,"#af6043");px(374,43,2,37,"#783a2d");
  if(!state.hasFuse){px(370,49,10,22,cream);px(370,53,10,13,"#4da5c9");drawArrow(375,36,"FUSE");}
  // A bubbling stockpot, a mixing station and a cookie courier.
  for(const x of [64,302]){
    px(x,192,107,50,"#6c3831");px(x,187,107,43,"#c6854d");px(x+3,190,101,33,"#f2c37f");
  }
  px(78,184,40,27,"#2d485a");oval(98,184,20,6,"#6c838e");oval(98,183,17,4,"#c54429");
  for(let i=0;i<4;i++)oval(87+i*7,182+Math.sin(tick*5+i)*2,2,2,"#ffbb50");
  steam(90,181,1);steam(105,180,2);
  oval(332,203,19,10,"#d14c3c");oval(332,199,19,7,cream);
  line(332,201,330+Math.cos(tick*6)*12,177,"#673523",4);
  for(let i=0;i<6;i++){const x=370+i%3*13,y=198+Math.floor(i/3)*13;oval(x,y,6,5,"#af652c");px(x,y,2,2,"#552d32");}
  elf(137,192,0,false);elf(352,183,2,false);elf(233+Math.sin(tick*.83)*115,121,1,true);
  sideDoor(true,"LIVING");
}
