import { getStore } from '@netlify/blobs';
import { report,storeName } from '../lib/stats.mjs';

export default async function(){
  const {starts,completions,replays,completionPercent,replayPercent} =
    await report(getStore({name:storeName,consistency:'strong'}));
  console.log(JSON.stringify({starts,completions,replays,completionPercent,replayPercent}));
  return new Response(null,{status:204});
}
export const config={schedule:'15 * * * *'};
