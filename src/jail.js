// The patrol stops while the player is in custody. Time keeps running.
const jail = (() => {
  const panel = document.getElementById("jail");
  const sentence = document.getElementById("sentence");
  const button = document.getElementById("wish");
  const cell = document.getElementById("cell").getContext("2d");
  const duration = 5;
  const opening = 0.52;
  function wishes(){
    return 1 + Object.values(state.easterEggs).filter(Boolean).length - state.wishesUsed;
  }
  function reset(){
    panel.hidden = true;
    state.jail = null;
    state.wishesUsed = 0;
  }
  function capture(){
    if (!running || state.jail) return;
    state.caughtCount++;
    resetControls();
    konamiBuffer = [];
    toastEl.classList.remove("show");
    state.jail = {left:duration, lift:0, unlocked:false, spent:false};
    panel.hidden = false;
    roomLabel.textContent = "NORTH POLE";
    button.disabled = !wishes();
    button.textContent = wishes() ? "★ Use a Christmas wish ("+wishes()+")" : "No wishes left · Hang tight!";
    beep(140,0.25,"sawtooth");
    showTime();
    draw();
  }
  function showTime(){
    const text = "Time until release • "+Math.ceil(state.jail.left)+"s";
    if(sentence.textContent !== text) sentence.textContent = text;
  }
  function wish(){
    const j = state.jail;
    if (!j || j.unlocked || !wishes()) return;
    state.wishesUsed++;
    j.unlocked = true;
    j.spent = true;
    button.disabled = true;
    button.textContent = "★ Wish granted!";
    sentence.textContent = "Santa sent a golden key.";
  }
  button.addEventListener("click", wish);
  function update(dt){
    const j = state.jail;
    if (!j.unlocked) {
      j.left = Math.max(0,j.left-dt);
      if (j.left > 0.00001) { showTime(); return; }
      j.unlocked = true;
      button.disabled = true;
      button.textContent = "You’re on the nice list!";
      sentence.textContent = "Time served. The door is opening.";
    }
    j.lift += dt/opening;
    if(j.lift < 1) return;
    state.jail = null;
    panel.hidden = true;
    resetControls();
    roomLabel.textContent = state.room;
    state.patrol.cooldown = 3;
    showToast(j.spent ? "Wish granted! Safe for 3s." : "Free at last! Safe for 3s.",1300);
  }
  function draw(){
    const j = state.jail;
    const rect = (x,y,w,h,color)=>{
      cell.fillStyle = color;
      cell.fillRect(Math.round(x),Math.round(y),w,h);
    };
    const star = (x,y,s,color)=>{
      rect(x-s,y,s*2+1,1,color);
      rect(x,y-s,1,s*2+1,color);
      if(s>2) rect(x-1,y-1,3,3,color);
    };
    rect(0,0,320,108,"#09132d");
    for(let i=0;i<48;i++) star(i*67%320,(i*37+tick*9)%96,i%4===0?1:0,"#bddeff");
    rect(0,88,320,20,"#c5def4");
    for(const x of [8,36,257,286]){
      const y=x===36||x===257?26:44;
      rect(x+11,79,5,15,"#8c553e");
      for(let n=0;n<4;n++){
        rect(x+9-n*3,y+n*12,9+6*n,13,"#147464");
        rect(x+9-n*3,y+n*12,9+6*n,3,"#e1f3ff");
        rect(x+10+(n%2)*6,y+n*12+6,3,3,n%2?"#ff5155":"#ffe269");
      }
      star(x+13,y-3,4,"#ffdf64");
    }
    // Frosted brick walls, two presents and a little inmate in a red cap.
    for(const x of [68,232]) for(let n=0;n<8;n++){
      rect(x,8+n*11,20,10,"#81414d");rect(x,8+n*11,18,3,"#b85a59");
    }
    rect(88,10,144,84,"#232e50");
    for(let i=0;i<18;i++) star(96+i*29%128,16+i*17%64,1,"#6884ac");
    for(const x of [100,194]){
      rect(x,73,24,20,x===100?"#c63249":"#148160");
      rect(x-2,72,28,5,"#edbe48");rect(x+10,69,4,24,"#ffdb74");
    }
    cell.save();
    cell.translate(160,68+Math.floor(Math.sin(tick*4)*2));
    cell.scale(2,2);
    drawPlayer(0,0,cell);
    cell.restore();
    const raise = Math.floor(90*j.lift);
    for(const x of [92,116,132,182,198,222]){
      for(let i=0;i<84;i+=4)rect(x,10+i-raise,6,4,i%12===0?"#ed344e":"#fff1d0");
    }
    rect(88,83-raise,144,10,"#4c607e");
    rect(88,83-raise,144,2,"#9ebada");
    rect(154,75-raise,12,10,"#ffc333");rect(157,77-raise,6,6,"#394259");
    rect(151,81-raise,18,13,"#ffcd4e");
    rect(158,84-raise,4,7,"#6a3b2b");
    rect(62,5,196,9,"#137153");rect(62,3,196,4,"#f4fcff");
    for(let x=70;x<256;x+=15) rect(x,10,5,6,x%2?"#ff5d5d":"#ffe25d");
    if(j.unlocked) for(let i=0;i<15;i++){
      const a=i*2.4, radius=16+j.lift*94;
      star(160+Math.cos(a)*radius,69+Math.sin(a)*radius,3,"#ffe475");
    }
  }
  return {reset,capture,wish,update,draw,wishes};
})();
