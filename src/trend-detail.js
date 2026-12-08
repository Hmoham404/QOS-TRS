import { aggregate, calculate, ratio } from './domain.js';
import { isSortingOnly } from './sorting.js';

export function dailyTrend(rows, metric, period) {
  const points = [];
  for (let date = period.start; date <= period.end;) {
    const value = aggregate(rows.filter(row => row.date === date))[metric];
    points.push({ key: 'day-' + date, group: 'day', start: date, end: date, value: value == null ? null : value * 100 });
    date = new Date(Date.parse(date + 'T12:00:00Z') + 86400000).toISOString().slice(0, 10);
  }
  return points;
}

export function metricBreakdown(rows, metric, period) {
  const selected = rows.filter(row => row.date >= period.start && row.date <= period.end && !isSortingOnly(row));
  const totals = aggregate(selected);
  const definitions = {
    trs: ['Temps théorique des conformes (s)', 'Temps requis (s)', totals.goodIdeal, totals.required * 60],
    performance: ['Temps théorique total (s)', 'Temps requis (s)', totals.ideal, totals.required * 60],
    availability: ['Temps machine (min)', 'Temps requis (min)', totals.runtime, totals.required],
    quality: ['Pièces conformes', 'Quantité totale', totals.good, totals.total],
    dle: ['Heures gammes', 'Heures déclarées', totals.earned, totals.labor],
    rejects: ['Pièces rebutées', 'Quantité totale', totals.rejects, totals.total],
  };
  const [numeratorLabel, denominatorLabel, numerator, denominator] = definitions[metric];
  return { rows: selected.map(row => ({ row, calculated: calculate(row) })), totals, numeratorLabel, denominatorLabel, numerator, denominator, value: metric === 'rejects' ? ratio(totals.rejects, totals.total) : totals[metric] };
}
