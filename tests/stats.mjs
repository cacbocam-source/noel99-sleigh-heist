import assert from 'node:assert/strict';
import {origin,record,report} from '../netlify/lib/stats.mjs';
import {config as event} from '../netlify/functions/round.mjs';
import {config as hourly} from '../netlify/functions/round-report.mjs';
assert(event.rateLimit && hourly.schedule);
const data=new Map();
const store={
  async set(key,val){data.set(key,val)},
  async get(key){return JSON.parse(data.get(key)??'null')},
  async setJSON(key,val){data.set(key,JSON.stringify(val))},
  async delete(key){data.delete(key)},
  async list({prefix,directories}){
    const keys=[...data.keys()].filter(k=>k.startsWith(prefix));
    return directories?{directories:[...new Set(keys.map(k=>k.split('/').slice(0,2).join('/')))]}:
      {blobs:keys.map(key=>({key}))};
  }
};
let now=new Date('2026-12-25T23:57:00Z');
const hit=(kind,overrides={})=>record(new Request(origin+event.path,{
  method:'POST',headers:{origin,'x-noel-event':kind},...overrides
}),()=>store,now).then(r=>r.status);
assert.equal((await report(store,now)).replayPercent,null);
assert.equal(await hit('start',{method:'GET'}),405);
assert.equal(await hit('start',{headers:{origin:'https://unrelated.example','x-noel-event':'start'}}),403);
assert.equal(await hit('start',{body:'anything'}),400);
assert.equal(await hit('profile'),400);
assert.equal(await hit('start',{headers:{origin:'null','x-noel-event':'start'}}),403);
assert.equal(await hit('start',{headers:{origin:'null','sec-fetch-site':'same-origin','x-noel-event':'start'}}),204);
const results=await Promise.all(Array.from({length:99},()=>hit('start')));
assert(results.every(status=>status===204));
await hit('complete');await hit('replay');await hit('complete');
for(const [key,value] of data)if(key.startsWith('tallies/'))assert.equal(value,'1');
const first=await report(store,now);
assert.deepEqual([first.starts,first.completions,first.replays,first.completionPercent,first.replayPercent],[101,2,1,2,50]);
now=new Date('2026-12-26T00:15:00Z');await hit('start');
assert.equal((await report(store,now)).starts,102);
now=new Date('2026-12-26T01:15:00Z');
const fail={...store,delete:async()=>{throw Error('interrupted')}};
await assert.rejects(report(fail,now));
assert.equal((await report(store,now)).starts,102);
assert.equal((await report(store,now)).starts,102);
assert.equal([...data.keys()].filter(k=>k.startsWith('tallies/')).length,1);
assert(data.get('rounds.csv').includes('2026-12-25,101,2,1'));
console.log('Anonymous events, concurrency, filtering, rates, UTC rollup and recovery OK');
