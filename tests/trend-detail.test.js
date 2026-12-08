import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dailyTrend, metricBreakdown } from '../src/trend-detail.js';
import { aggregate } from '../src/domain.js';

const rows = JSON.parse(readFileSync(new URL('../src/seed.json', import.meta.url))).records;
test('Le détail quotidien conserve les jours absents et les calculs pondérés de chaque indicateur', () => {
  const period = {start:'2026-10-01',end:'2026-10-08'};
  for (const metric of ['trs','performance','availability','quality','dle']) {
    const points = dailyTrend(rows, metric, period);
    assert.equal(points.length, 8);
    assert.equal(points.find(p => p.start === '2026-10-04').value, null);
    const detail = metricBreakdown(rows, metric, period);
    assert.equal(detail.value, aggregate(rows)[metric]);
    assert.equal(detail.numerator / detail.denominator, detail.value);
    assert.equal(detail.rows.length, 63);
    const day = metricBreakdown(rows, metric, points[0]);
    assert.ok(day.rows.every(({row}) => row.date === '2026-10-01'));
  }
});
