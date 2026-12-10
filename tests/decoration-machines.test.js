import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { calculate, aggregate, validateRecord } from '../src/domain.js';
import { createLocalStore } from '../src/local-data.js';
import { trsLosses } from '../src/curves.js';
import { buildExcelExport } from '../src/excel-export.js';
const seed=JSON.parse(readFileSync(new URL('../src/seed.json',import.meta.url),'utf8'));
const sample={...seed.records[3],department:'screen-printing',opening_min:480,planned_min:0,breakdown_min:0,startup_min:0,changeover_min:0,good_qty:12000,startup_rejects:0,production_rejects:0,cycle_seconds:5,standard_seconds:7.5,labor_hours:24};
test('Décoration : trois machines, capacité pondérée, DLE inchangé et historique conservé',()=>{
  const old=calculate(sample),three=calculate({...sample,machine_count:3});
  assert.ok(Math.abs(three.trs-12000/17280)<1e-12);
  assert.equal(three.dle,old.dle);
  assert.equal(old.trs,calculate({...sample,machine_count:1}).trs);
  const rows=[{...sample,machine_count:3},{...sample,machine_count:2,opening_min:240}];
  assert.equal(aggregate(rows).trs,24000*5/((480*3+240*2)*60));
  assert.equal(aggregate(rows).required,1920);
  assert.ok(Math.abs(trsLosses(rows).total-trsLosses(rows).speedGain+aggregate(rows).goodIdeal/60-1920)<1e-8);
  for (const count of [0,5,1.5]) assert.ok(validateRecord({...sample,machine_count:count}).length);
});
test('Décoration : modification historique locale et export des machines',async()=>{
  const values=new Map(),store=createLocalStore(seed,{getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)});
  const data=store.read('screen-printing');
  const row={...sample,id:crypto.randomUUID(),date:'2026-12-09',press_id:data.presses[0].id,article_id:data.articles[0].id};
  const original=store.saveRecord(row,'screen-printing');
  const changed=store.saveRecord({...original,machine_count:3},'screen-printing');
  assert.equal(changed.cycle_seconds,original.cycle_seconds);
  assert.ok(Math.abs(calculate(changed).trs-calculate(original).trs/3)<1e-12);
  const {default:ExcelJS}=await import('exceljs');
  const book=new ExcelJS.Workbook();await book.xlsx.load(await buildExcelExport([changed],store.read('screen-printing')));
  const sheet=book.getWorksheet('Relevés'),headers=sheet.getRow(1).values;
  assert.equal(sheet.getCell(2,headers.indexOf('Nombre de machines affectées')).value,3);
  assert.equal(sheet.getCell('H2').value,1440);
});
test('Migration 22 rejouable : historique préservé, calcul SQL identique et bornes machines',async()=>{
  const db=new PGlite();
  try {
    await db.exec('create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key,email text); create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;');
    const dir=new URL('../supabase/',import.meta.url);
    for (const file of readdirSync(dir).filter(name=>/^\d\d_.*\.sql$/.test(name)).sort()) await db.exec(readFileSync(new URL(file,dir),'utf8'));
    const migration=readFileSync(new URL('22_decoration_machines.sql',dir),'utf8');
    await db.exec(migration);
    assert.equal((await db.query('select count(*)::int as n from production_records where machine_count is not null')).rows[0].n,0);
    await db.exec("insert into production_records(id,date,shift,press_id,article_id,department,opening_min,planned_min,good_qty,startup_rejects,production_rejects,labor_hours,machine_count) select 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa','2026-12-09','Matin',p.id,a.id,'screen-printing',480,0,12000,0,0,24,3 from presses p, articles a where p.department='screen-printing' and a.department='screen-printing' limit 1");
    const record=(await db.query("select * from production_records where id='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'")).rows[0];
    const metric=(await db.query('select trs,performance from production_metrics where id=$1',[record.id])).rows[0];
    assert.ok(Math.abs(Number(metric.trs)-calculate(record).trs)<1e-12);
    assert.ok(Math.abs(Number(metric.performance)-calculate(record).performance)<1e-12);
    await assert.rejects(db.query('update production_records set machine_count=5 where id=$1',[record.id]));
  } finally {await db.close();}
});
