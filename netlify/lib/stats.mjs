// An event is a single anonymous tally mark. Keys are random per write, never
// shared between events or returned to the browser. Concurrent plays cannot
// overwrite each other, and no client IP, user agent or session is stored here.
import { randomUUID } from 'node:crypto';
export const origin = 'https://noel99-sleigh-heist.netlify.app';
export const storeName = 'noel99-stats';
const kinds=['start','complete','replay'];
const dateKey = d => d.toISOString().slice(0,10);
const headers = {'cache-control':'no-store','x-robots-tag':'noindex'};
const reply = status => new Response(null,{status,headers});

export async function record(request,openStore,now=new Date()){
  const url=new URL(request.url);
  if(request.method!=='POST')return reply(405);
  // Some browsers omit Origin or send "null" for no-referrer POSTs.
  // Require affirmative same-origin evidence and reject conflicting headers.
  const source=request.headers.get('origin');
  const site=request.headers.get('sec-fetch-site');
  const sameSite=site==='same-origin' && (!source || source==='null' || source===origin);
  if(url.origin!==origin || !(sameSite || (!site && source===origin)))return reply(403);
  const event=request.headers.get('x-noel-event');
  if(!kinds.includes(event) || url.search || (request.body && !(await request.body.getReader().read()).done))return reply(400);
  try{
    await openStore().set('tallies/'+dateKey(now)+'/'+event+'-'+randomUUID(),'1');
    return reply(204);
  }catch{return reply(503);}
}

const empty=()=>({starts:0,completions:0,replays:0});
export function summarize(blobs){
  const n=empty();
  for(const {key} of blobs){
    const kind=key.split('/').at(-1).split('-')[0];
    if(kind==='start' || kind==='replay') n.starts++;
    if(kind==='replay')n.replays++;
    if(kind==='complete')n.completions++;
  }
  return n;
}
function rates(n){
  const percent=(a,b)=>b?Math.round(a*1000/b)/10:null;
  return {...n,completionPercent:percent(n.completions,n.starts),replayPercent:percent(n.replays,n.completions)};
}

// Only the scheduled job writes reports. Closed UTC days are archived before
// removing their tally marks. A restart during cleanup uses the saved total.
export async function report(store,now=new Date()){
  const cutoff=dateKey(new Date(+now-3600000));
  const days=await store.get('daily.json',{type:'json'})||{};
  const {directories}=await store.list({prefix:'tallies/',directories:true});
  const pending={};
  const cleanup=[];
  for(const folder of directories){
    const day=folder.replace(/^tallies\//,'').replace(/\/$/,'');
    if(!/^\d{4}-\d\d-\d\d$/.test(day))continue;
    const {blobs}=await store.list({prefix:'tallies/'+day+'/'});
    if(day<cutoff){
      days[day]??=summarize(blobs);
      for(const {key} of blobs)if(cleanup.length<300)cleanup.push(key);
    } else pending[day]=summarize(blobs);
  }
  if(cleanup.length)await store.setJSON('daily.json',days);
  const all={...days,...pending},total=empty();
  for(const d of Object.values(all))for(const field of Object.keys(total))total[field]+=d[field];
  const snapshot={asOf:now.toISOString(),...rates(total),
    replayDefinition:'Play Again starts divided by finishes, across all rounds.',
    recentUTC:Object.keys(all).sort().reverse().slice(0,31).map(day=>({day,...all[day]}))};
  await store.set('report.json',JSON.stringify(snapshot,null,2));
  const csv=['UTC day,Starts (including replays),Completions,Replays',
    ...Object.keys(all).sort().map(d=>[d,all[d].starts,all[d].completions,all[d].replays].join(','))];
  await store.set('rounds.csv',csv.join('\n')+'\n');
  for(let i=0;i<cleanup.length;i+=10)await Promise.all(cleanup.slice(i,i+10).map(key=>store.delete(key)));
  return snapshot;
}
