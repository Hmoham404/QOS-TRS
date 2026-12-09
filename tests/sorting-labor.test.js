import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { sortingLaborTotals, sortingLaborErrors, sortingRecord, sortingHoursTotal, normalizeSortingLabor } from '../src/sorting.js';
import { aggregate } from '../src/domain.js';

test('Groupes de tri : 3 × 5 h + 1 × 6 h = 21 h et 4 MOD, validation des durées et totaux', () => {
  const groups = [{operators:3,hours:5},{operators:1,hours:6}];
  const totals = sortingLaborTotals(groups);
  assert.deepEqual(totals,{sorting_hours:21,sorting_operators:4});
  const row = {...totals, sorting_labor:groups};
  assert.deepEqual(sortingLaborErrors(row),[]);
  assert.deepEqual(sortingLaborErrors({sorting_hours:12,sorting_operators:3}),[]);
  for (const bad of [[],[null],[{operators:1.5,hours:5}],[{operators:1,hours:25}],[{operators:0,hours:5}],[{operators:1,hours:''}]]) {
    assert.ok(sortingLaborErrors({...row,sorting_labor:bad}).length);
  }
  assert.ok(sortingLaborErrors({...row,sorting_hours:22}).length);
  assert.ok(sortingLaborErrors({...row,sorting_operators:5}).length);
  assert.deepEqual(sortingLaborTotals([{operators:3,hours:0.1},{operators:1,hours:0.2}]),{sorting_hours:0.5,sorting_operators:4});
});

test('Tri sans détail : chaque relevé est un groupe MOD × durée, sans multiplier les totaux de groupes déjà calculés', () => {
  const base=sortingRecord({opening_min:480,sorting_hours:5.2,sorting_operators:8});
  const other={...base,sorting_operators:9};
  assert.equal(sortingHoursTotal(base),41.6);
  const totals=aggregate([base,other]);
  assert.equal(totals.sorting,88.4);
  assert.equal(totals.sortingOperators,17);
  assert.notEqual(totals.sorting,17*10.4);
  const normalized=normalizeSortingLabor(base);
  assert.deepEqual(normalized.sorting_labor,[{operators:8,hours:5.2}]);
  assert.equal(normalized.sorting_hours,41.6);
  assert.equal(sortingHoursTotal(normalized),41.6);
  assert.equal(normalizeSortingLabor(normalized),normalized);
  assert.equal(aggregate([base,normalized]).sorting,83.2);
  assert.equal(sortingHoursTotal({...base,sorting_operators:null}),5.2);
  assert.equal(sortingHoursTotal({...base,sorting_labor:[{operators:3,hours:5},{operators:1,hours:6}],sorting_hours:21,sorting_operators:4}),21);
});

test('Migration 21 : détail conservé, anciens totaux intacts et incohérences refusées', async () => {
  const db = new PGlite();
  try {
    await db.exec('create table public.production_records(id integer primary key, sorting_operators integer, sorting_hours numeric); insert into public.production_records values(1,3,12);');
    const sql = readFileSync(new URL('../supabase/21_sorting_labor.sql',import.meta.url),'utf8');
    await db.exec(sql); await db.exec(sql);
    assert.deepEqual((await db.query('select * from public.production_records')).rows[0],{id:1,sorting_operators:3,sorting_hours:'12',sorting_labor:null});
    const groups = JSON.stringify([{operators:3,hours:5},{operators:1,hours:6}]);
    await db.query('update public.production_records set sorting_operators=4,sorting_hours=21,sorting_labor=$1 where id=1',[groups]);
    assert.equal((await db.query('select sorting_labor from public.production_records')).rows[0].sorting_labor[0].operators,3);
    await assert.rejects(db.exec('update public.production_records set sorting_hours=22 where id=1'));
    for (const bad of ['[]','{}','[null]','[{"operators":1.5,"hours":5}]','[{"operators":1,"hours":25}]'])
      await assert.rejects(db.query('update public.production_records set sorting_labor=$1 where id=1',[bad]));
  } finally { await db.close(); }
});
