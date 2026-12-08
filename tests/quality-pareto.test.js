import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeQualityRecords, loadQualityDefects } from '../server/quality-defects.js';
import { qualityReport, qualityPareto } from '../src/quality-pareto.js';
import { qualityPrintHtml } from '../src/quality-print.js';
import handler from '../api/quality-defects.js';

const from='2026-12-07',to='2026-12-07';
const entry=(id,extra={})=>({id,production_date:from,department:'Injection',machine_code:'D140.1',product_reference:'PRODUCT',scrap_qty:10,defect_type:'Bavure',defect_breakdown:[{type:'Bavure ',qty:'6'},{type:'Rayure',qty:'4'}],...extra});
test('Qualité : normalisation, dates, doublons et métadonnées personnelles exclues',()=>{
  const row=entry('1',{note:'REF_ARTICLE: ARTICLE\nNOTE_QUALITE: privé',operator_names:'SECRET'});
  const result=normalizeQualityRecords([row,row,entry('2',{production_date:'2026-12-06'}),entry('3',{department:'Sérigraphie'})],from,to);
  assert.equal(result.records.length,2);
  assert.equal(result.records[0].article,'ARTICLE');
  assert.equal(result.records[1].department,'screen-printing');
  assert.equal(result.reviewCount,0);
  assert.ok(!JSON.stringify(result).includes('privé'));
  assert.ok(!JSON.stringify(result).includes('SECRET'));
  const totals=qualityReport(result.records);
  assert.equal(totals.total,20);
  assert.deepEqual(totals.items.map(item=>item.quantity),[12,8]);
  assert.equal(totals.items.at(-1).cumulative,1);
  assert.equal(qualityReport(result.records,{department:'screen-printing',type:'bavure'}).total,6);
  assert.equal(qualityPareto(result.records,{machine:'inconnue'}).total,0);
});
test('Qualité : anciens détails dans les notes, défaut inconnu et incohérences signalées',()=>{
  const result=normalizeQualityRecords([
    entry('1',{defect_breakdown:null,note:'REPARTITION_DEFAUTS: [{"type":"Point blanc","qty":3}]'}),
    entry('2',{defect_breakdown:[{type:'Bavure',qty:15}]}),
    entry('3',{defect_breakdown:[{type:'Bavure',qty:-2},{type:'Rayure',qty:'abc'}]}),
    entry('4',{defect_breakdown:null,defect_type:'Point noir'}),
  ],from,to);
  assert.equal(result.reviewCount,3);
  assert.equal(result.records[0].defects.find(item=>item.type==='Défaut non renseigné').quantity,7);
  assert.equal(result.records[1].defects[0].quantity,15);
  assert.equal(result.records[3].defects[0].quantity,10);
});
test('Qualité : lecture paginée limitée aux champs et dates utiles, compatibilité sans defect_breakdown',async()=>{
  const calls=[];
  const fetchImpl=async(url,options)=>{
    calls.push({url,options});
    const query=new URL(url).searchParams;
    if(query.get('select').includes('defect_breakdown')) return {ok:false,status:400,json:async()=>({code:'42703',message:'defect_breakdown does not exist'})};
    const first=options.headers.Range==='0-499';
    return {ok:true,json:async()=>first?Array.from({length:500},(_,i)=>entry(String(i),{defect_breakdown:null})): [entry('500',{defect_breakdown:null})]};
  };
  const result=await loadQualityDefects(from,to,{fetchImpl});
  assert.equal(result.records.length,501);
  assert.equal(calls.length,3);
  assert.equal(calls[2].options.headers.Range,'500-999');
  assert.ok(calls.every(call=>call.options.cache==='no-store' && !call.options.method));
  assert.ok(calls.every(call=>new URL(call.url).searchParams.get('and').includes(from)));
  assert.ok(!calls.some(call=>call.url.includes('operator_names')));
});
test('Qualité : impression avec tous les départements, graphiques, filtres et libellés échappés',()=>{
  const data=normalizeQualityRecords([entry('1',{defect_breakdown:[{type:'<script>x</script>',qty:10}]})],from,to);
  const filters={department:'',type:'',machine:'',article:''};
  const html=qualityPrintHtml({...data,filters,summary:qualityReport(data.records,filters)});
  assert.ok(html.includes('<svg'));
  assert.ok(html.includes('Assemblage'));
  assert.ok(html.includes('&lt;script&gt;x&lt;/script&gt;'));
  assert.ok(!html.includes('<script>'));
  const empty=qualityPrintHtml({status:'empty',reviewCount:0,filters,summary:qualityReport([],filters)});
  assert.ok(empty.includes('Aucun défaut déclaré'));
  assert.ok(qualityPrintHtml({status:'error'}).includes('indisponibles'));
});
test('API qualité : méthodes et périodes invalides refusées avant accès externe',async()=>{
  for(const req of [{method:'POST',url:'/'},{method:'GET',url:'/?from=2026-02-30&to=2026-02-30'},{method:'GET',url:'/?from=2026-12-07&to=2026-01-01'}]){
    const res={headers:{},setHeader(key,value){this.headers[key]=value;},end(body){this.body=body;}};
    await handler(req,res);
    assert.ok([400,405].includes(res.statusCode));
    assert.equal(res.headers['Cache-Control'],'no-store');
  }
});
