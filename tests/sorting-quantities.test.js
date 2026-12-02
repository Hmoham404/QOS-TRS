import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { validateRecord } from '../src/domain.js';
import { isSortingOnly, sortedQty, sortingRecord } from '../src/sorting.js';

test('Tri : MOD, quantité bonne et rebut sont des entiers positifs et ne changent pas la nature du relevé', () => {
  const base = { date: '2026-12-02', shift: 'Matin', opening_min: 480, planned_min: 0, sorting_hours: 12 };
  const sorting = sortingRecord({ ...base, sorting_operators: 3, sorting_good_qty: 950, sorting_rejects: 50 });
  assert.equal(isSortingOnly(sorting), true);
  assert.equal(sortedQty(sorting), 1000);
  assert.equal(sortedQty({ sorting_good_qty: 10 }), null);
  assert.ok(!validateRecord(sorting).some(e => e.includes('tri doivent')));
  assert.ok(validateRecord({ ...sorting, blocked_qty: 2.5 }).some(e => e.includes('quantité bloquée')));
  for (const bad of [{ sorting_operators: 1.5 }, { sorting_good_qty: -1 }, { sorting_rejects: '4' }])
    assert.ok(validateRecord({ ...sorting, ...bad }).some(e => e.includes('du tri doivent')), JSON.stringify(bad));
});

test('La migration 20 ajoute les colonnes du tri, rejouable, avec contrôle des valeurs', async () => {
  const db = new PGlite();
  try {
    await db.exec('create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;');
    for (const name of ['01_schema','02_import_excel','03_stop_journal','04_daily_review','05_planning_public_access','06_loss_categories','07_departments','08_welding','09_read_performance','10_performance_required_time','11_shift_time','12_net_opening_time','13_labor_and_work_order','14_sorting_hours','15_department_lines','16_assembly_sorting_references','17_independent_production_sorting','18_hourly_log','19_delete_records'])
      await db.exec(readFileSync(new URL(`../supabase/${name}.sql`, import.meta.url), 'utf8'));
    for (let i = 0; i < 2; i++) await db.exec(readFileSync(new URL('../supabase/20_sorting_blocked_quantities.sql', import.meta.url), 'utf8'));
    const { id } = (await db.query('select id from public.production_records limit 1')).rows[0];
    assert.equal((await db.query('select sorting_operators from public.production_records where id = $1', [id])).rows[0].sorting_operators, null);
    await db.query('update public.production_records set sorting_operators = 2, sorting_good_qty = 90, sorting_rejects = 10 where id = $1', [id]);
    await assert.rejects(db.query('update public.production_records set sorting_rejects = -1 where id = $1', [id]));
    await db.query('update public.production_records set blocked_qty = 25 where id = $1', [id]);
    await assert.rejects(db.query('update public.production_records set blocked_qty = -5 where id = $1', [id]));
  } finally { await db.close(); }
});
