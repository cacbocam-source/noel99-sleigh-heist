// Playback only. The bundled performance follows the first phrase of the 1915 score.
// When audible autoplay is blocked, let a real gesture start both clocks together.
function openingMusic(){
  const el=id=>document.getElementById(id);
  const track=el('overture'), prompt=el('open-options'), mute=el('opening-mute');
  let mode='idle', request=0;
  function show(next){
    mode=next;
    prompt.hidden=next!=='waiting';
    el('wrapping').style.visibility=prompt.hidden?'visible':'hidden';
    mute.hidden=next!=='playing';
  }
  function stop(){
    request++;
    show('done');
    track.pause?.();
  }
  function silent(){
    request++;
    show('silent');
    track.pause?.();
  }
  function play(user=false){
    if(document.hidden || mode==='done')return;
    const first=mode==='idle', token=++request;
    if(!track.play){silent();return;}
    show('starting');
    const failed=error=>{
      if(token!==request)return;
      if(first && !user && error?.name==='NotAllowedError')show('waiting');
      else silent();
    };
    try{
      const playback=track.play();
      if(playback?.then) playback.then(()=>{
        if(token===request)show('playing');
      },failed);
      else show('playing');
    }catch(error){failed(error);}
  }
  el('open-music').addEventListener('click',()=>play(true));
  el('open-quiet').addEventListener('click',silent);
  el('cover').addEventListener('click',()=>{if(mode==='waiting')play(true);});
  mute.addEventListener('click',()=>{
    track.muted=!track.muted;
    mute.setAttribute('aria-pressed',String(!track.muted));
    mute.textContent=track.muted?'♫ OFF':'♫ ON';
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden && (mode==='playing'||mode==='starting')){
      request++;
      show(mode==='playing'?'paused':'idle');
      track.pause();
    }else if(!document.hidden && mode==='paused')play();
  });
  return {
    stop,
    ready(){
      if(mode==='idle')play();
      return mode==='playing'||mode==='silent';
    },
    get waiting(){return mode==='waiting';},
    unlock(){if(mode==='waiting')play(true);}
  };
}
