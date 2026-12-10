import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSorting, loadQualitySorting } from '../server/quality-sorting.js';
import { sortingSummary } from '../src/quality-sorting.js';
import handler from '../api/quality-sorting.js';
const from='2026-12-01',to='2026-12-31';
const row={id:'a',sorting_date:'2026-12-09',department:'Décoration',hours:8,headcount:6,good_qty:950,scrap_qty:50,client_name:'Client',operator_names:'PRIVATE'};
test('Tri qualité : heures-personnes, départements, doublons et données incomplètes',()=>{
  const data=normalizeSorting([row,row,{...row,id:'b',department:'Assemblage',hours:5.5,headcount:4},{...row,id:'old',sorting_date:'2026-11-30'}],from,to);
  assert.equal(data.records.length,2);
  assert.equal(JSON.stringify(data).includes('PRIVATE'),false);
  assert.equal(sortingSummary(data.records).personHours,70);
  assert.equal(sortingSummary(data.records).hours,13.5);
  assert.equal(sortingSummary(data.records,'screen-printing').good,950);
  const incomplete=normalizeSorting([{...row,headcount:null,good_qty:null}],from,to);
  assert.equal(sortingSummary(incomplete.records).personHours,null);
  assert.equal(sortingSummary(incomplete.records).good,null);
  assert.equal(sortingSummary(incomplete.records).review,true);
  assert.equal(sortingSummary([]).personHours,null);
});
test('Tri qualité : pagination en lecture seule et erreurs sans faux zéro',async()=>{
  const calls=[];
  const data=await loadQualitySorting(from,to,{fetchImpl:async(url,options)=>{
    calls.push({url,options});
    return {ok:true,json:async()=>calls.length===1?Array.from({length:500},(_,i)=>({...row,id:String(i)})):[]};
  }});
  assert.equal(data.records.length,500);
  assert.equal(calls[1].options.headers.Range,'500-999');
  assert.ok(calls[0].url.includes('/sorting_hours?'));
  assert.ok(!calls[0].url.includes('operator_names'));
  assert.equal(calls[0].options.method,undefined);
  await assert.rejects(loadQualitySorting(from,to,{fetchImpl:async()=>({ok:false,status:503})}));
});
test('API tri : dates et méthodes invalides refusées avant la lecture',async()=>{
  for (const [method,url,status] of [['POST','/',405],['GET','/?from=bad&to=bad',400]]) {
    const res={setHeader(){},end(body){this.body=JSON.parse(body);}};
    await handler({method,url},res);
    assert.equal(res.statusCode,status);
  }
});
