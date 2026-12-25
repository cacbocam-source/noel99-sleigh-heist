import { getStore } from '@netlify/blobs';
import { record,storeName } from '../lib/stats.mjs';

export default request => record(request,()=>getStore(storeName));

export const config = {
  path:'/api/round',
  rateLimit:{windowLimit:30,windowSize:60,aggregateBy:['ip','domain']}
};
