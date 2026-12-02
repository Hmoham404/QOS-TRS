import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { createLocalStore } from '../src/local-data.js';
import seed from '../src/seed.json' with { type: 'json' };

const memory = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), get length() { return m.size; }, key: i => [...m.keys()][i] }; };

test('Le stockage local supprime un seul relevé et refuse une version périmée ou absente', () => {
  const store = createLocalStore(seed, memory());
  const data = store.read();
  const count = data.records.length;
  const target = data.records[0];
  store.deleteRecord(target);
  const after = store.read().records;
  assert.equal(after.length, count - 1);
  assert.ok(!after.some(r => r.id === target.id));
  assert.throws(() => store.deleteRecord(target), /n’existe plus/);
  const other = after[0];
  store.saveRecord({ ...other, notes: 'modifié ailleurs' });
  assert.throws(() => store.deleteRecord({ ...other, updated_at: '2000-01-01T00:00:00.000Z' }), /autre onglet/);
  assert.equal(store.read().records.length, count - 1);
});

test('La migration 19 autorise la suppression des relevés seulement, pour l’accès public', async () => {
  const db = new PGlite();
  try {
    await db.exec('create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;');
    for (const name of ['01_schema','02_import_excel','03_stop_journal','04_daily_review','05_planning_public_access','06_loss_categories','07_departments','08_welding','09_read_performance','10_performance_required_time','11_shift_time','12_net_opening_time','13_labor_and_work_order','14_sorting_hours','15_department_lines','16_assembly_sorting_references','17_independent_production_sorting','18_hourly_log'])
      await db.exec(readFileSync(new URL(`../supabase/${name}.sql`, import.meta.url), 'utf8'));
    const { id, updated_at } = (await db.query('select id, updated_at from public.production_records limit 1')).rows[0];
    await db.exec('set role anon');
    await assert.rejects(db.query('delete from public.production_records where id = $1', [id]));
    await db.exec('reset role');
    for (let i = 0; i < 2; i++) await db.exec(readFileSync(new URL('../supabase/19_delete_records.sql', import.meta.url), 'utf8'));
    const before = (await db.query('select count(*)::int n from public.production_records')).rows[0].n;
    await db.exec('set role anon');
    // Same filter as the site: id and version.
    const stale = await db.query('delete from public.production_records where id = $1 and updated_at = $2 returning id', [id, new Date(0)]);
    assert.equal(stale.rows.length, 0);
    const done = await db.query('delete from public.production_records where id = $1 and updated_at = $2 returning id', [id, updated_at]);
    assert.equal(done.rows.length, 1);
    await assert.rejects(db.query('delete from public.presses'));
    await assert.rejects(db.query('delete from public.articles'));
    await db.exec('reset role');
    assert.equal((await db.query('select count(*)::int n from public.production_records')).rows[0].n, before - 1);
  } finally { await db.close(); }
});
