import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {PGlite} from '@electric-sql/pglite';
import {calculate,aggregate,validateRecord} from '../src/domain.js';
import {extraLossDefaults} from '../src/losses.js';
import {trsLosses} from '../src/curves.js';
import {buildExcelExport} from '../src/excel-export.js';
import {departmentSeed} from '../src/departments.js';
const row={department:'metallization',opening_min:60,planned_min:0,...extraLossDefaults(),breakdown_min:0,startup_min:0,changeover_min:0,good_qty:100,startup_rejects:10,production_rejects:10,blocked_qty:30,cycle_seconds:5,standard_seconds:180,labor_hours:8};
test('Production : total incluant les bloquées, qualité et performance, rebuts séparés',()=>{
  const c=calculate(row),old=calculate({...row,blocked_qty:null});
  assert.equal(c.total,150);assert.equal(c.rejects,20);assert.equal(c.blocked,30);
  assert.equal(c.quality,100/150);assert.equal(c.performance,150*5/3600);
  assert.equal(c.trs,old.trs);assert.equal(c.dle,old.dle);
  const total=aggregate([row,{...row,blocked_qty:0}]);
  assert.equal(total.total,270);assert.equal(total.rejects,40);assert.equal(total.blocked,30);
  assert.equal(total.quality,200/270);
  assert.ok(Math.abs(trsLosses([row]).total+100*5/60-60)<1e-10);
  assert.equal(trsLosses([row]).items.find(item=>item.key==='blocked').minutes,2.5);
  assert.ok(validateRecord({...row,opening_min:1,planned_min:1,good_qty:0,startup_rejects:0,production_rejects:0}).some(e=>e.includes('temps machine')));
});
test('Export Excel : total, performance et qualité incluent les bloquées',async()=>{
  const data=departmentSeed('metallization');
  const record={...row,id:crypto.randomUUID(),date:'2026-12-09',shift:'Matin',press_id:data.presses[0].id,article_id:data.articles[0].id};
  const {default:ExcelJS}=await import('exceljs');const book=new ExcelJS.Workbook();
  await book.xlsx.load(await buildExcelExport([record],data));
  const details=book.getWorksheet('Relevés');
  assert.equal(details.getCell('M2').value,150);
  assert.equal(details.getCell('S2').value,calculate(row).performance);
  assert.equal(details.getCell('T2').value,100/150);
});
test('SQL : migration 23 rejouable, calcul identique à JS et blocage sans temps machine refusé',async()=>{
  const db=new PGlite();
  try {
    await db.exec('create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key,email text);create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;');
    const directory=new URL('../supabase/',import.meta.url);
    for(const file of readdirSync(directory).filter(file=>/^\d\d_.*\.sql$/.test(file)).sort()) await db.exec(readFileSync(new URL(file,directory),'utf8'));
    await db.exec(readFileSync(new URL('23_blocked_production_total.sql',directory),'utf8'));
    const original=(await db.query('select * from production_records where opening_min>planned_min and good_qty>0 limit 1')).rows[0];
    await db.query('update production_records set blocked_qty=30 where id=$1',[original.id]);
    const saved=(await db.query('select * from production_records where id=$1',[original.id])).rows[0];
    const metric=(await db.query('select * from production_metrics where id=$1',[original.id])).rows[0],c=calculate(saved);
    assert.equal(metric.total_qty,c.total);
    for(const field of ['performance','quality','trs']) assert.ok(Math.abs(Number(metric[field])-c[field])<1e-10,field);
    assert.equal(saved.good_qty,original.good_qty);
    await assert.rejects(db.query('update production_records set good_qty=0,startup_rejects=0,production_rejects=0,planned_min=opening_min,breakdown_min=0,startup_min=0,changeover_min=0,staffing_min=0,mold_breakdown_min=0,peripherals_min=0,material_shortage_min=0,quality_stop_min=0,power_cut_min=0,adjustment_min=0,other_loss_min=0 where id=$1',[original.id]),/blocked_production_requires_runtime/);
  } finally {await db.close();}
});
