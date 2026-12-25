// A replay is one new round, counted once. Don't measure page views or the intro.
function tally(event){
  if(location.origin!=='https://noel99-sleigh-heist.netlify.app' ||
     navigator.globalPrivacyControl || navigator.doNotTrack==='1')return;
  try {
    fetch('/api/round',{method:'POST',headers:{'X-Noel-Event':event},
      mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',
      keepalive:true,cache:'no-store'}).catch(()=>{});
  } catch { /* The game always works without statistics. */ }
}
