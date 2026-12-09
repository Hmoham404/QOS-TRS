import test from 'node:test';
import assert from 'node:assert/strict';
import { factorySummary } from '../src/factory-summary.js';

const dataset = (department, row) => ({department, presses:[{id:'same',name:department}], articles:[{id:'same',code:department}], records:[{
  id:'same',press_id:'same',article_id:'same',date:'2026-12-07',good_qty:640,startup_rejects:10,production_rejects:0,
  opening_min:4800,planned_min:0,cycle_seconds:360,standard_seconds:360,operator_count:10,labor_duration_hours:8,labor_hours:999,
  ...row,
}]});
const data = [dataset('injection',{}),dataset('assembly',{good_qty:80,opening_min:960,operator_count:2,cycle_seconds:720})];
test('Usine : les effectifs 10 et 2 pondèrent le DLE à 75 %, chaque cycle reste indépendant pour l’OEE', () => {
  const result = factorySummary(data,'2026-12-07','2026-12-07');
  assert.equal(result.totals.earned,72);
  assert.equal(result.totals.labor,96);
  assert.equal(result.totals.dle,.75);
  assert.notEqual(result.totals.dle,(.8+.5)/2);
  const expectedOee = (.8 * 640 + 1 * 80) / 720;
  assert.equal(result.totals.trs,expectedOee);
  assert.notEqual(result.totals.trs,80/96);
  assert.notEqual(result.totals.trs,(.8+1)/2);
  assert.equal(result.departments[0].oeeWeight,640/720);
  assert.equal(result.departments[1].oeeWeight,80/720);
  assert.ok(Math.abs(result.departments.reduce((sum,d)=>sum+d.oeeWeight*d.totals.trs,0)-expectedOee)<1e-12);
  assert.equal(result.departments[0].dleWeight,80/96);
  assert.equal(result.departments[1].dleWeight,16/96);
  assert.ok(Math.abs(result.departments.reduce((sum,d)=>sum+d.dleWeight*d.totals.dle,0)-result.totals.dle)<1e-12);
  assert.equal(new Set(result.presses.map(p=>p.id)).size,2);
  assert.equal(result.totals.rejects,20);
  assert.equal(result.totals.total,740);
});
test('Usine : les dates sans saisie restent non calculables et le tri seul ne pèse pas dans l’OEE/DLE', () => {
  const result = factorySummary(data,'2026-12-08','2026-12-08');
  assert.equal(result.totals.dle,null);
  assert.equal(result.totals.trs,null);
  assert.equal(result.departments[0].oeeWeight,null);
  assert.equal(result.departments[0].dleWeight,null);
  const sorting = dataset('welding',{good_qty:0,startup_rejects:0,opening_min:480,planned_min:480,operator_count:null,labor_duration_hours:null,labor_hours:0,sorting_hours:12});
  const withSorting = factorySummary([...data,sorting],'2026-12-07','2026-12-07');
  assert.equal(withSorting.totals.dle,.75);
  assert.equal(withSorting.totals.trs,factorySummary(data).totals.trs);
  assert.equal(withSorting.departments[2].oeeWeight,0);
  assert.equal(withSorting.totals.sorting,12);
  assert.equal(withSorting.departments[2].dleWeight,0);
});

test('OEE usine : sans conformes le taux est absent, les taux supérieurs à 100 % sont conservés', () => {
  const zero = dataset('injection',{good_qty:0,startup_rejects:10});
  assert.equal(factorySummary([zero]).totals.trs,null);
  const high = dataset('assembly',{good_qty:160,opening_min:960,cycle_seconds:720});
  const result = factorySummary([zero,high]);
  assert.equal(result.totals.trs,2);
  assert.equal(result.departments[0].oeeWeight,0);
  assert.equal(result.departments[1].oeeWeight,1);
  const invalid = dataset('welding',{opening_min:0,good_qty:1000});
  const withoutInvalid = factorySummary([high,invalid]);
  assert.equal(withoutInvalid.totals.trs,2);
  assert.equal(withoutInvalid.oeeQuantity,160);
  assert.equal(withoutInvalid.departments[1].oeeWeight,0);
});
