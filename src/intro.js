// The same animation clock drives opening and game. No timers carry into play.
const intro = (() => {
  const byId = id => document.getElementById(id);
  const layer = byId('intro'), wrap = byId('wrapping'), art = byId('packaging');
  const sky = byId('stars'), markers = byId('parcels'), cover = byId('cover');
  const music = openingMusic();
  const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = n => { const x=clamp(n); return x*x*(3-2*x); };
  const palette = ['#ffeb9c','#6fffee','#fff','#97b6ff','#ff9167','#fff'];
  const coverMs = 7000;
  let active = true, previous = null, time = 0;
  let markerCount = -1;
  function surface(el) {
    const w = el.clientWidth, h = el.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2, 2400/Math.max(1,w,h));
    const width = Math.round(w*ratio), height = Math.round(h*ratio);
    if(el.width!==width || el.height!==height){ el.width=width; el.height=height; }
    const c = el.getContext('2d');
    c.setTransform(ratio,0,0,ratio,0,0);
    c.clearRect(0,0,w,h);
    return [c,w,h];
  }

  // Fixed star directions keep the flight smooth and leave the game seed untouched.
  function skyway(c,w,h,t,reduce) {
    const warp = reduce ? 0 : ease((t-2.85)/1.6);
    const travel = Math.max(0,t-2.85);
    const drift = reduce ? 0 : (t+7)*.006 + travel*travel*.6;
    const reach = Math.hypot(w,h)*.52;
    c.save();
    c.translate(w/2,h/2);
    if (warp>0) {
      const light=c.createRadialGradient(0,0,0,0,0,reach*.7);
      light.addColorStop(0,'#f9fff5'); light.addColorStop(.09,'#88fff7');
      light.addColorStop(.4,'#1266c8'); light.addColorStop(1,'#142e7e00');
      c.globalAlpha=warp*.94; c.fillStyle=light;
      c.fillRect(-w/2,-h/2,w,h);
    }
    for(let i=1;i<=420;i++){
      const angle = i*2.399963, z = (i*.41421356+drift*(1+i%7*.048))%1;
      const r=reach*z*z, x=Math.cos(angle)*r, y=Math.sin(angle)*r;
      if(Math.abs(x)>w*.5+r*warp*.38 || Math.abs(y)>h*.5+r*warp*.38)continue;
      const size=.75+i%9*.16, color=palette[i%palette.length];
      c.globalAlpha = clamp(z*5)*clamp((1-z)*9)*(reduce ? .72 : .68+.31*Math.cos(t*2+i));
      c.fillStyle=color;
      if(warp>0){
        const tail=1-.38*warp;
        c.beginPath(); c.moveTo(x*tail,y*tail); c.lineTo(x,y);
        c.strokeStyle=color; c.lineWidth=size*(.65+warp*z); c.stroke();
      }
      c.fillRect(x,y,size,size);
      if(i%17===0 && warp<.2){
        c.fillRect(x-size*2,y,size*5,1);
        c.fillRect(x,y-size*2,1,size*5);
      }
    }
    c.restore();
  }
  function finish(){
    if (!active) return;
    active=false;
    music.stop();
    layer.hidden=true;
    startOverlay.style.transform='';
    byId('game').removeAttribute('inert');
    sky.width=markers.width=1;
    playBtn.focus({preventScroll:true});
  }
  function showCover(progress,reduce){
    const lit = Math.ceil(progress*7);
    if(lit!==markerCount){
      wrap.setAttribute('aria-valuenow',String(lit));
      markerCount=lit;
    }
    drawMarkers(...surface(markers),progress,reduce);
  }
  function unwrap(c,w,h,t,reduce){
    const fade=ease(t/.32);
    if(!art.hidden){
      art.style.opacity=String(1-fade);
      art.hidden=fade===1;
    }
    c.save(); c.globalAlpha=fade;
    drawGift(c,w,h,t,reduce);
    c.restore();
    if(t>=4.4){
      const arrive=ease((t-4.4)/.6);
      layer.style.opacity=String(1-arrive);
      if(!reduce)startOverlay.style.transform='scale(' + (.68+.32*arrive) + ')';
    }
  }
  function frame(now) {
    if(!active || !cover.complete)return;
    if(!cover.naturalWidth){finish();return;}
    if(!music.ready()){
      previous=null;
      skyway(...surface(sky),-7,true);
      return;
    }
    // Start when the inline artwork is available. Never charge background time.
    if(previous!==null) time+=Math.max(0,now-previous);
    previous=now;
    const t=(time-coverMs)/1000, reduce=!!motion?.matches;
    if(t>=5){finish();return;}
    const [c,w,h]=surface(sky);
    skyway(c,w,h,t,reduce);
    if(t<0) showCover(time/coverMs,reduce);
    else unwrap(c,w,h,t,reduce);
  }
  byId('skip').addEventListener('click',finish);
  document.addEventListener('visibilitychange',()=>{previous=null;});
  return {get active(){return active;},finish,frame,music};
})();
