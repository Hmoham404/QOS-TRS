import test from 'node:test';
import assert from 'node:assert/strict';
import { productionReport, reportDle } from '../src/production-report.js';

test('Le temps délivré utilise les conformes et chaque temps standard historique par pièce, pas le TC', () => {
  const report = productionReport([{
    department: 'injection', articles: [{ id: 'base', name: 'Base', code: 'B', mold_cycle_seconds: 40, cavities: 8, standard_seconds: 4 }],
    records: [
      { article_id: 'base', date: '2026-11-01', good_qty: 720, cycle_seconds: 99, standard_seconds: 5 },
      { article_id: 'base', date: '2026-11-30', good_qty: 360, cycle_seconds: 99, standard_seconds: 10 },
      { article_id: 'base', date: '2026-12-01', good_qty: 999, standard_seconds: 5 },
    ],
  }, { department: 'welding', articles: [], records: [{ article_id: 'weld', date: '2026-11-15', good_qty: 600, cycle_seconds: 3, standard_seconds: 6 }] }], '2026-11-01', '2026-11-30');
  assert.equal(report.hours, 3);
  assert.equal(report.count, 3);
  assert.equal(report.lines.length, 3);
  assert.deepEqual(report.lines.map(line => line.standard), [5, 10, 6]);
  assert.equal(reportDle(report.hours, ''), null);
  assert.equal(reportDle(report.hours, '0'), null);
  assert.equal(reportDle(report.hours, '-1'), null);
  assert.equal(reportDle(report.hours, '1,5'), 2);
});

test('Le rapport ne confond pas absence, zéro production et données invalides', () => {
  const articles = [{ id: 'base', name: 'Base', mold_cycle_seconds: 40, cavities: 8, standard_seconds: 5 }];
  const empty = productionReport([{department:'injection', articles, records:[]}], '2026-11-01', '2026-11-30');
  assert.equal(empty.count, 0);
  assert.equal(empty.lines[0].standard, 5);
  const zero = productionReport([{department:'injection', articles, records:[{article_id:'base', date:'2026-11-15', good_qty:0, standard_seconds:5}]}], '2026-11-01', '2026-11-30');
  assert.equal(zero.count, 1);
  assert.equal(reportDle(zero.hours,'8'), 0);
  const invalid = productionReport([{department:'injection', articles, records:[{article_id:'base', date:'2026-11-15', good_qty:10, standard_seconds:null}]}], '2026-11-01', '2026-11-30');
  assert.equal(invalid.invalid,true);
  assert.equal(invalid.hours,null);
  for (const quantity of [null, undefined, '', ' ']) {
    const missing = productionReport([{department:'injection',articles,records:[{article_id:'base',date:'2026-11-15',good_qty:quantity,standard_seconds:5}]}], '2026-11-01', '2026-11-30');
    assert.equal(missing.invalid,true);
    assert.equal(missing.hours,null);
  }
});
