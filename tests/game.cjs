const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const file=process.argv[2]||path.join(__dirname,'..','public','index.html');
const html=fs.readFileSync(file,'utf8');
const js=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].map(m=>m[1].includes('src=')?fs.readFileSync(path.resolve(path.dirname(file),m[1].match(/src=["']([^"']+)/)[1]),'utf8'):m[2]).find(t=>t.includes('function initGame'));
const noop=()=>{};
const context=new Proxy({measureText:t=>({width:t.length*5}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(ob,key)=>ob[key]||noop});
const el=(dataset={},id='')=>{
  const events={}, classes=new Set();
  const o={dataset,id,width:480,height:320,style:{setProperty:noop},classList:{toggle:(k,on)=>on?classes.add(k):classes.delete(k),contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k)},getContext:()=>context,
    addEventListener(name,fn){(events[name] ||= []).push(fn)},focus:noop,blur:noop,closest:()=>null, matches:()=>false,setAttribute:noop,removeAttribute:noop,
    fire(name,props={}){for(const fn of events[name]||[])fn({target:o,currentTarget:o,preventDefault:noop,stopPropagation:noop,...props})},click(){o.fire('click')}};
  return o;
};
const ids={},get=id=>ids[id]??=el({},id);
const colors=['RED','GREEN','GOLD'], fuse=colors.map(color=>el({color}));
const controls=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].map(key=>el({key}));
const actions=['A','B'].map(action=>el({action}));
const all=q=>q==='.fuse-btn'?fuse:q==='[data-key]'?controls:q==='[data-action]'?actions:q.includes('data-key')?[...controls,...actions]:[];
const document={...el(),body:el(),getElementById:get,querySelectorAll:all,querySelector:q=>q[0]==='#'?get(q.slice(1)):all(q)[0],hidden:false,visibilityState:'visible'};
document.activeElement=document.body;
const window=el();
get('cover').complete=true;
get('cover').naturalWidth=960;
get('parcels').clientWidth=320;get('parcels').clientHeight=40;
get('stars').clientWidth=390;get('stars').clientHeight=844;
let frame,now=0,seed=100;
let starts=0,stops=0,rendered=null;
window.AudioContext=class {
  state="running";
  createGain(){return {gain:{},connect:noop,disconnect:noop}}
  createBuffer(channels,length,rate){
    assert.equal(channels,1); assert.equal(rate,22050);
    rendered=new Float32Array(length);
    return {getChannelData:()=>rendered};
  }
  createBufferSource(){return {connect:noop,disconnect:noop,
    start(){assert(this.loop);starts++},stop(){stops++;this.onended?.()}}}
};

const rng=Object.create(Math);rng.random=()=> (seed-100+0.2)/900;
const runtime={window,document,console,requestAnimationFrame:fn=>frame=fn,setTimeout:noop,clearTimeout:noop,localStorage:{getItem(){throw Error('Storage denied')}},performance:{now:()=>now},Math:rng,navigator:{},location:{search:''},URLSearchParams,matchMedia:()=>({matches:false,addEventListener:noop})};
window.window=window;window.document=document;
const source=js.replace(/\}\)\(\);\s*$/, 'globalThis.read=()=>({intro,sleigh,walkThrough,inBeam,jail,state,running,won,elapsed,penalty,bonus,activeKeys,currentSeedCode,update,render,renderWinScene});})();');
vm.runInNewContext(source,runtime,{filename:file});
const read=runtime.read,down=(key,repeat=false)=>window.fire('keydown',{key,repeat,target:document.body}),up=key=>window.fire('keyup',{key,target:document.body}),press=k=>{down(k);up(k)};
const tap=btn=>{btn.fire('pointerdown',{pointerId:1});btn.fire('pointerup',{pointerId:1})};
const act=()=>seed%2?press('e'):tap(actions[0]);
const toss=()=>seed%2?press('f'):tap(actions[1]);
// Cover, visibility pause, untying, lid, warp, and a clean handoff to Play.
assert.match(html,/src="data:image\/webp;base64,UklGR/);
let boxes=[];
get('wrapping').setAttribute=(name,value)=>{if(name==='aria-valuenow')boxes.push(Number(value))};
frame(0);frame(100);frame(1200);frame(2400);frame(3999);
assert(read().intro.active && !read().running);
document.hidden=true;document.fire('visibilitychange');frame(4050);
document.hidden=false;document.fire('visibilitychange');frame(9000);
frame(9500);frame(10500);frame(12000);
assert.deepEqual(boxes,[0,1,2,3,4,5,6,7]);
assert(!get('packaging').hidden && read().intro.active);
frame(12001);
get('stars').clientWidth=844;get('stars').clientHeight=390;
for(let i=1;i<=49;i++)frame(12001+i*100);
assert(get('packaging').hidden && read().intro.active && !read().running && starts===0);
frame(17001);
assert(get('intro').hidden && !read().intro.active && !read().running);
for (const skip of ['Enter',' ','Escape','button','reduce']){
  const freshWindow=el(), freshDoc={...document,...el()};
  const nodes={};
  freshDoc.getElementById=id=>nodes[id]??=el({},id);
  let next;
  const copy={...runtime,document:freshDoc,window:freshWindow,requestAnimationFrame:fn=>next=fn};
  freshWindow.matchMedia=()=>({matches:skip==='reduce'});
  vm.runInNewContext(source,copy);
  Object.assign(nodes.cover,{complete:true,naturalWidth:960});
  for(const id of ['parcels','stars'])Object.assign(nodes[id],{clientWidth:320,clientHeight:256});
  next(0);next(7777);
  if(skip==='reduce'){next(10000);next(12000)}
  else if(skip==='button')nodes.skip.click();
  else freshWindow.fire('keydown',{key:skip,target:freshDoc.body});
  assert(!copy.read().intro.active && nodes.intro.hidden && !copy.read().running);
}
// Exercise the actual media element integration before the gameplay simulations.
const embedded=html.match(/id="overture"[^>]*src="data:audio\/mpeg;base64,([^"]+)"/);
assert(embedded && Buffer.from(embedded[1],'base64').length>200000);
for(const policy of ['auto','tap','quiet','error','late','keyboard']){
  const nodes={}, doc={...document,...el(),hidden:false,getElementById:id=>nodes[id]??=el({},id)};
  const keyboard=el();
  let next,resolveLate,plays=0,playing=false;
  const copy={...runtime,window:keyboard,document:doc,requestAnimationFrame:fn=>next=fn};
  vm.runInNewContext(source,copy);
  Object.assign(nodes.cover,{complete:true,naturalWidth:960});
  for(const id of ['parcels','stars'])Object.assign(nodes[id],{clientWidth:330,clientHeight:300});
  nodes.overture.play=()=>({then(ok,fail){
    plays++;
    if(policy==='error')return fail({name:'NotSupportedError'});
    if(policy==='late'){resolveLate=ok;return;}
    if(plays===1 && policy!=='auto')return fail({name:'NotAllowedError'});
    playing=true;
    ok();
  }});
  nodes.overture.pause=()=>{playing=false};
  next(0);
  if(policy==='late'){
    nodes.skip.click();resolveLate();next(10);
    assert(!playing && nodes.intro.hidden && nodes['opening-mute'].hidden);
    continue;
  }
  if(['tap','quiet','keyboard'].includes(policy)){
    next(16000);
    assert(!nodes['open-options'].hidden && !playing && copy.read().intro.active);
    if(policy==='keyboard')keyboard.fire('keydown',{key:'Enter',target:doc});
    else nodes[policy==='quiet'?'open-quiet':'open-music'].click();
    assert(nodes['open-options'].hidden);
    next(16001);
  }
  const sound=!['quiet','error'].includes(policy);
  assert.equal(playing,sound);
  if(sound){
    nodes['opening-mute'].click();assert(nodes.overture.muted);
    nodes['opening-mute'].click();assert(!nodes.overture.muted);
  }
  doc.hidden=true;doc.fire('visibilitychange');assert(!playing);
  doc.hidden=false;doc.fire('visibilitychange');assert.equal(playing,sound);
  next(20000);next(27900);
  assert(nodes.packaging.hidden && !copy.read().running);
  if(policy==='auto')next(32000);else nodes.skip.click();
  assert(!playing && nodes.intro.hidden && !copy.read().running);
  doc.hidden=true;doc.fire('visibilitychange');doc.hidden=false;doc.fire('visibilitychange');
  assert(!playing);
}
console.log('Orchestra autoplay, tap, keyboard, silent mode, pause, mute, skip, failure and handoff OK');
const marks=[];
runtime.location.origin='https://noel99-sleigh-heist.netlify.app';
runtime.fetch=(url,opts)=>{
  assert.equal(url,'/api/round');assert.equal(opts.method,'POST');
  assert.equal(opts.credentials,'omit');assert.equal(opts.body,undefined);
  assert.equal(opts.referrerPolicy,'no-referrer');
  assert.deepEqual(Object.keys(opts.headers),['X-Noel-Event']);
  marks.push(opts.headers['X-Noel-Event']);
  return Promise.resolve({});
};
get('credits').showModal=()=>get('credits').open=true;
get('credits').close=()=>get('credits').open=false;
get('about').click();press('Enter');assert(get('credits').open && !read().running);
get('credits-close').click();assert(!get('credits').open);assert.deepEqual(marks,[]);
now=17001;
get('mute-btn').click();
frame(now+=16);
const total=Number(process.argv[3]||900);
const seeds=new Set(), cl=new Set();
let dt,steps=0,s;
const step=()=>{now+=dt*1000;steps++;if(seed===100)frame(now);else read().update(dt)};
function move(x,y){
  const from=s.room;
  for(const [axis,target,neg,pos] of [['x',x,'ArrowLeft','ArrowRight'],['y',y,'ArrowUp','ArrowDown']]){
    const delta=target-s.player[axis];if(Math.abs(delta)<1)continue;
    const dir=delta<0?neg:pos,b=controls.find(c=>c.dataset.key===dir);
    if(seed%2)down(dir);else b.fire('pointerdown',{pointerId:1});
    for(let i=0;Math.sign(delta)*(target-s.player[axis])>0.1;i++){
      if(i>600)throw Error('stuck in '+s.room+' '+JSON.stringify({p:s.player,dir,target,bake:s.bakeActive,fuse:s.fuseModalActive,keys:[...read().activeKeys]}));
      step();
      if(from!==s.room || s.cockpit){
        if(seed%2)up(dir);else b.fire('pointerup',{pointerId:1});
        return;
      }
      if(s.jail) {
        assert.equal(read().activeKeys.size,0);
        const heldAt = [s.player.x,s.player.y];
        if(seed%3===0)get('wish').click();else act();
        for(let n=0;s.jail&&n<360;n++)step();
        assert(!s.jail && get('jail').hidden);
        assert.deepEqual([s.player.x,s.player.y],heldAt);
        if(seed%2)down(dir);else b.fire('pointerdown',{pointerId:1});
      }
    }
    if(seed%2)up(dir);else b.fire('pointerup',{pointerId:1});
  }
}
const use=(x,y)=>{move(x,y);act()};
function verify(){
  s=read().state;
  assert(read().running&&!read().won);
  assert.equal(starts-stops,1);
  assert(!s.jail && !s.wishesUsed && read().jail.wishes()===1);
  assert.equal(s.room,'LIVING ROOM');assert(!s.hasFuse&&!s.cookiesPlated&&!s.breakerFixed&&!s.beaconLit&&!s.hasDough&&!s.cookiesBaked&&!s.partsFound&&!s.deerHitched);
  assert.equal(read().penalty+read().bonus,0);assert.equal(read().activeKeys.size,0);
  assert(get('end-overlay').classList.contains('hidden'));
}
for(seed=100;seed<100+total;seed++){
  dt=seed===100?1/60:[1/25,1/30,1/40,1/50][seed%4];
  if(seed===100)get('play-btn').click();else get('replay-btn').click();
  verify();seeds.add(read().currentSeedCode);cl.add(s.fuseSeq.join('/'));
  if(seed%7===0){
    for(const k of ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','f','e'])press(k);
    assert(s.easterEggs.konami);
  }
  use(115,73);assert(s.tvClicks===1);act();act();assert(s.easterEggs.falken);
  move(66,165);move(28,165);assert.equal(s.room,'KITCHEN');
  use(375,82);assert(s.hasFuse);use(110,82);assert(s.hasDough);use(240,82);assert(s.bakeActive);
  if(seed%5===0){get('bake-stop-btn').click();assert.equal(s.burntCount,1);act();assert(s.bakeActive)}
  for(let i=0;i<150&&s.bakePos<61;i++)step();
  if(seed%2)press(' ');else get('bake-stop-btn').click();
  assert(s.cookiesBaked);move(412,165);move(452,165);assert.equal(s.room,'LIVING ROOM');
  use(240,129);assert(s.cookiesPlated);
  use(395,75);assert(s.fuseModalActive);
  fuse.find(b=>b.dataset.color!==s.fuseSeq[0]).click();assert.equal(s.fuseInput.length,0);
  get('fuse-cancel-btn').click();assert(!s.fuseModalActive);act();
  for(const color of s.fuseSeq)fuse.find(b=>b.dataset.color===color).click();
  assert(s.breakerFixed);
  move(240,289);assert.equal(s.room,'SNOWY YARD');use(82,68);assert(s.beaconLit);
  use(95,125);assert(s.easterEggs.cart);use(215,215);toss();assert(s.projectiles.length>0);use(365,120);assert.equal(s.partsFound,3);
  move(412,165);move(452,165);assert.equal(s.room,'REINDEER PADDOCK');
  toss();assert(s.carrots.length>0);
  for(let i=0;i<500&&s.deerHitched<3;i++)step();
  assert(s.ready && !read().won);
  move(28,165);assert.equal(s.room,'SNOWY YARD');
  move(400,48);assert.equal(s.room,'ROOFTOP');
  move(240,166);assert(s.cockpit);
  if(seed%2)act();else get('launch-sleigh').click();
  assert(s.flight && read().running);
  const scoreTime=read().elapsed;
  for(let i=0;i<340&&!read().won;i++)step();
  assert.equal(read().elapsed,scoreTime);
  assert.equal(s.deerHitched,3);assert(read().won&&!read().running);assert(!get('end-overlay').classList.contains('hidden'));
  assert.equal(starts,stops);
  if(seed===100)frame(now+=16);
}
assert.equal(marks.length,2*total);
assert.equal(marks[0],'start');
assert.equal(marks.filter(x=>x==='complete').length,total);
assert.equal(marks.filter(x=>x==='replay').length,total-1);
get('end-about').click();assert(get('credits').open && read().won);
get('credits-close').click();
get('replay-btn').click();verify();
assert.equal(marks.at(-1),'replay');
console.log({file,fullRuns:total,uniqueSeeds:seeds.size,uniqueBreakerSequences:cl.size,steps,winReplay:'OK',blockedStorage:'OK'});
down('ArrowUp');window.fire('blur');assert.equal(read().activeKeys.size,0);console.log('After blur, pressed keys:',[...read().activeKeys]);up('ArrowUp');
window.fire('focus');document.fire('visibilitychange');
get('play-btn').click();
s=read().state;
move(28,165);move(110,82);act();move(240,82);down('e');down('e',true);up('e');
assert(s.bakeActive && !s.burntCount);console.log('Held interaction leaves oven running:',s.bakeActive,'burn count:',s.burntCount);
get('play-btn').click();
s=read().state;
move(240,289);act();
move(90,106);act();assert.equal(s.partsFound,1);console.log('Near upper left snowdrift without power, parts:',s.partsFound);
get('play-btn').click();
s=read().state;
move(240,289);move(412,165);move(450,165);move(449,165);
toss();assert(s.carrots.every(c=>c.x<=456));for(let i=0;i<160;i++)step();console.log('Reindeer positions after carrot thrown into right wall:',s.reindeer.map(d=>Math.round(d.x)));

// Reproduce flashlight capture using the real collision test.
get('play-btn').click();s=read().state;
assert(rendered.length>22050*20 && rendered.some(v=>v>0.8));
assert.equal(starts-stops,1);
get('music-btn').click();assert.equal(starts,stops);
get('music-btn').click();assert.equal(starts-stops,1);
document.hidden=true;document.fire('visibilitychange');assert.equal(starts,stops);
document.hidden=false;document.fire('visibilitychange');assert.equal(starts-stops,1);
function caught(){
  s.player.x=160;s.player.y=125;
  s.safeTime=0;
  Object.assign(s.guards[s.room][0],{x:110,y:125,angle:0,sway:0,wait:1});
  for(let i=0;i<12;i++)read().update(.02);
  read().update(.02); assert(s.jail);assert(!get('jail').hidden);
}
caught(); assert.equal(s.caughtCount,1);
press('f');assert(s.jail&&!s.jail.unlocked);
get('wish').click();press('e');assert.equal(s.wishesUsed,1);
for(let i=0;i<12;i++)read().update(.05);
assert(!s.jail && s.safeTime>2.8);
assert.equal(read().jail.wishes(),0);
caught();press('e');assert(!s.jail.unlocked);
for(let i=0;i<98;i++)read().update(.05);
assert(s.jail && !s.jail.unlocked);
for(let i=0;i<15;i++)read().update(.05);
assert(!s.jail);assert.equal(s.wishesUsed,1);
s.player.x=115;s.player.y=72;
press('e');press('e');press('e');assert.equal(read().jail.wishes(),1);
caught();tap(actions[0]);assert(s.jail.spent && s.wishesUsed===2);
get('replay-btn').click();verify();
console.log("Music loop, visibility, mute, repeated capture, release, wish and restart OK");

const routes=new Set();
for(seed=100;seed<100+total;seed++){
  get('play-btn').click();s=read().state;
  const [mom,dad]=s.guards[s.room];
  assert.equal(s.guards['SNOWY YARD'].length,2);
  assert.notEqual(mom.tx,dad.tx);
  routes.add([mom.tx,mom.ty,dad.tx,dad.ty].join(','));
}
assert.equal(routes.size,total);
get('play-btn').click();s=read().state;
move(240,289);assert.equal(s.room,'SNOWY YARD');
move(400,48);assert.equal(s.room,'ROOFTOP');move(240,166);
assert(s.cockpit && !s.ready);act();assert(!s.flight);press('Escape');assert(!s.cockpit);
move(400,289);assert.equal(s.room,'SNOWY YARD');
caught();assert.equal(s.room,'SNOWY YARD');press('e');
for(let i=0;i<14;i++)read().update(.05);
assert(!s.jail);
move(240,48);assert.equal(s.room,'LIVING ROOM');
for(let i=0;i<8;i++)step();
assert.equal(s.room,'LIVING ROOM');
assert.equal(read().inBeam({x:0,y:0,angle:Math.PI/2},{x:1,y:65}),true);
assert.equal(read().inBeam({x:0,y:0,angle:Math.PI/2},{x:40,y:65}),false);
console.log('Unique guard routes:',routes.size,'outdoor capture, early boarding, blocked launch, return trips and cone orientation OK');
