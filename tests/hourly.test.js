import test from 'node:test';
import assert from 'node:assert/strict';
import { currentShift, hourSlots, currentSlot, hourErrors, mergeHourly, canUseHourly, applyHourly, newShiftRecord, hourlyTarget, emptyHour } from '../src/hourly.js';
import { validateRecord, calculate } from '../src/domain.js';
import { createLocalStore } from '../src/local-data.js';
import seed from '../src/seed.json' with { type: 'json' };

const memory = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k), get length() { return m.size; }, key: i => [...m.keys()][i] }; };

test('Le poste en cours suit 06/14/22 h et la nuit reste rattachée à la veille', () => {
  assert.deepEqual(currentShift(new Date(2026, 11, 1, 6, 0)), { date: '2026-12-01', shift: 'Matin' });
  assert.deepEqual(currentShift(new Date(2026, 11, 1, 13, 59)), { date: '2026-12-01', shift: 'Matin' });
  assert.deepEqual(currentShift(new Date(2026, 11, 1, 14, 0)), { date: '2026-12-01', shift: 'Après-Midi' });
  assert.deepEqual(currentShift(new Date(2026, 11, 1, 23, 10)), { date: '2026-12-01', shift: 'Nuit' });
  assert.deepEqual(currentShift(new Date(2026, 11, 2, 3, 10)), { date: '2026-12-01', shift: 'Nuit' });
  assert.deepEqual(currentShift(new Date(2027, 0, 1, 2, 0)), { date: '2026-12-31', shift: 'Nuit' });
});

test('Les créneaux couvrent la durée du poste et passent minuit', () => {
  const night = hourSlots({ shift: 'Nuit', shift_start: '22:00', shift_duration_min: 480 });
  assert.equal(night.length, 8);
  assert.deepEqual(night[1], { slot: 1, start: '23:00', end: '00:00' });
  assert.equal(night[7].end, '06:00');
  assert.equal(hourSlots({ shift: 'Matin', shift_duration_min: 720 }).length, 12);
  assert.equal(hourSlots({ shift: 'Matin', opening_min: 450 }).length, 8);
  const r = { date: '2026-12-01', shift: 'Nuit', shift_start: '22:00', shift_duration_min: 480 };
  assert.equal(currentSlot(r, new Date(2026, 11, 2, 1, 30)), 3);
  assert.equal(currentSlot(r, new Date(2026, 11, 1, 21, 0)), null);
  assert.equal(currentSlot(r, new Date(2026, 11, 2, 6, 0)), null);
});

test('Une heure refuse quantités non entières, causes hors département et plus de 60 min d’arrêt', () => {
  assert.deepEqual(hourErrors({ ...emptyHour(0), good_qty: 120, stops: { breakdown_min: 15, adjustment_min: 5 } }), []);
  assert.ok(hourErrors({ ...emptyHour(0), good_qty: 1.5 }).length);
  assert.ok(hourErrors({ ...emptyHour(0), stops: { breakdown_min: 45, material_shortage_min: 20 } }).some(e => e.includes('60')));
  assert.ok(hourErrors({ ...emptyHour(0), stops: { mold_breakdown_min: 5 } }, 'assembly').length);
  assert.ok(hourErrors({ ...emptyHour(0), stops: { planned_min: 5 } }).length);
});

test('Les heures modifiées sur l’appareil remplacent le même créneau sans effacer les autres', () => {
  const server = [{ slot: 0, good_qty: 10 }, { slot: 2, good_qty: 30 }];
  assert.deepEqual(mergeHourly(server, [{ slot: 2, good_qty: 33 }, { slot: 1, good_qty: 20 }]).map(h => [h.slot, h.good_qty]), [[0, 10], [1, 20], [2, 33]]);
});

test('Les totaux du relevé sont la somme des heures et restent valides pour les calculs existants', () => {
  const data = { presses: seed.presses, articles: seed.articles, records: [] };
  const article = seed.articles.find(a => a.active);
  const base = newShiftRecord({ data, scope: 'test', date: '2026-12-01', shift: 'Matin', press_id: seed.presses[0].id, article_id: article.id, operator_count: 2, planned_qty: '', storage: memory() });
  const record = applyHourly(base, [
    { ...emptyHour(1), good_qty: 100, production_rejects: 2, stops: { breakdown_min: 10 }, note: 'Bourrage' },
    { ...emptyHour(0), good_qty: 80, startup_rejects: 5, stops: { startup_min: 15, breakdown_min: 5 }, note: '' },
  ]);
  assert.equal(record.good_qty, 180);
  assert.equal(record.startup_rejects, 5);
  assert.equal(record.production_rejects, 2);
  assert.equal(record.breakdown_min, 15);
  assert.equal(record.startup_min, 15);
  assert.equal(record.planned_qty, null);
  assert.deepEqual(record.hourly_log.map(h => h.slot), [0, 1]);
  assert.equal(record.notes, '07:00–08:00 · Bourrage');
  assert.deepEqual(validateRecord(record), []);
  assert.equal(calculate(record).runtime, record.opening_min - 30);
  assert.equal(hourlyTarget(record.cycle_seconds), Math.floor(3600 / record.cycle_seconds));
});

test('La saisie horaire ne remplace pas un relevé déjà rempli dans le formulaire complet', () => {
  assert.equal(canUseHourly(undefined), true);
  assert.equal(canUseHourly({ good_qty: 0, startup_rejects: 0, production_rejects: 0, breakdown_min: 0 }), true);
  assert.equal(canUseHourly({ good_qty: 500, startup_rejects: 0, production_rejects: 0 }), false);
  assert.equal(canUseHourly({ good_qty: 500, hourly_log: [{ slot: 0 }] }), true);
  assert.equal(canUseHourly({ good_qty: 0, timeline_complete: true }), false);
});

test('Le stockage local conserve le détail horaire et renvoie le relevé enregistré', () => {
  const store = createLocalStore(seed, memory());
  const data = store.read();
  const article = data.articles.find(a => a.active), press = data.presses.find(p => p.active);
  const base = newShiftRecord({ data, scope: 'test', date: '2031-01-15', shift: 'Matin', press_id: press.id, article_id: article.id, operator_count: 1, planned_qty: 900, storage: memory() });
  const first = store.saveRecord(applyHourly(base, [{ ...emptyHour(0), good_qty: 50 }]));
  assert.ok(first.updated_at);
  const saved = store.read().records.find(r => r.id === base.id);
  assert.equal(saved.hourly_log.length, 1);
  const second = store.saveRecord(applyHourly(saved, mergeHourly(saved.hourly_log, [{ ...emptyHour(1), good_qty: 60 }])));
  assert.equal(second.good_qty, 110);
  assert.equal(store.read().records.find(r => r.id === base.id).hourly_log.length, 2);
  assert.throws(() => store.saveRecord(applyHourly(saved, [{ ...emptyHour(2), good_qty: 1 }])), /autre onglet/);
});

test('La migration 18 est rejouable, garde l’historique et refuse un détail horaire mal formé', async () => {
  const { PGlite } = await import('@electric-sql/pglite');
  const { readFileSync } = await import('node:fs');
  const db = new PGlite();
  try {
    await db.exec('create role anon;create role authenticated;create schema auth;create table auth.users(id uuid primary key);create function auth.uid() returns uuid language sql stable as $$select null::uuid$$;');
    for (const name of ['01_schema','02_import_excel','03_stop_journal','04_daily_review','05_planning_public_access','06_loss_categories','07_departments','08_welding','09_read_performance','10_performance_required_time','11_shift_time','12_net_opening_time','13_labor_and_work_order','14_sorting_hours','15_department_lines','16_assembly_sorting_references','17_independent_production_sorting'])
      await db.exec(readFileSync(new URL(`../supabase/${name}.sql`, import.meta.url), 'utf8'));
    const before = (await db.query('select count(*)::int n from public.production_records')).rows[0].n;
    for (let i = 0; i < 2; i++) await db.exec(readFileSync(new URL('../supabase/18_hourly_log.sql', import.meta.url), 'utf8'));
    const rows = (await db.query(`select count(*)::int n, count(*) filter (where hourly_log = '[]'::jsonb)::int empty from public.production_records`)).rows[0];
    assert.equal(rows.n, before);
    assert.equal(rows.empty, before);
    const id = (await db.query('select id from public.production_records limit 1')).rows[0].id;
    await db.query(`update public.production_records set hourly_log = '[{"slot":0,"good_qty":10}]'::jsonb where id = $1`, [id]);
    await assert.rejects(db.query(`update public.production_records set hourly_log = '{"slot":0}'::jsonb where id = $1`, [id]));
  } finally { await db.close(); }
});

test('Début et fin du poste : durée, créneaux adaptés et temps d’ouverture', async () => {
  const { shiftDuration, withShiftTime, shiftTimeError, hourSlots, shiftEndTime } = await import('../src/hourly.js');
  assert.equal(shiftDuration('06:00', '14:00'), 480);
  assert.equal(shiftDuration('22:00', '06:00'), 480);
  assert.equal(shiftDuration('07:00', '07:00'), 0);
  assert.equal(shiftEndTime('22:00', 480), '06:00');
  const base = { shift: 'Matin', shift_duration_min: 480, opening_min: 450, pause_min: 20, meeting_min: 5, five_s_min: 5, operator_count: 2, labor_duration_hours: 8 };
  const r = withShiftTime(base, '07:00', '17:30');
  assert.equal(r.shift_start, '07:00');
  assert.equal(r.shift_duration_min, 630);
  assert.equal(r.opening_min, 600);
  assert.equal(r.labor_duration_hours, 10.5);
  const slots = hourSlots(r);
  assert.equal(slots.length, 11);
  assert.deepEqual(slots.at(-1), { slot: 10, start: '17:00', end: '17:30' });
  assert.equal(shiftTimeError(base, '06:00', '06:20'), 'Le poste est plus court que les pauses, réunion et 5S.');
  assert.equal(shiftTimeError(base, '', '14:00'), 'Renseignez le début et la fin du poste.');
  assert.equal(shiftTimeError(base, '06:00', '14:00'), null);
});
