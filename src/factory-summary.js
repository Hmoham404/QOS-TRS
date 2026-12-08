import { aggregate, ratio } from './domain.js';

// Weight departments by required machine time (OEE) and actual labor hours (DLE).
// Keep each operation's recorded cycle and labor standard, regardless of catalogue changes.
export function factorySummary(datasets, from, to) {
  const rows = [], presses = [], articles = [];
  const departments = datasets.map(data => {
    const selected = data.records.filter(row => (!from || row.date >= from) && (!to || row.date <= to));
    rows.push(...selected.map(row => ({...row, department:data.department, press_id:`${data.department}:${row.press_id}`})));
    presses.push(...data.presses.map(press => ({...press, id:`${data.department}:${press.id}`})));
    articles.push(...data.articles.map(article => ({...article, department:data.department})));
    return {id:data.department, totals:aggregate(selected)};
  });
  const totals = aggregate(rows);
  return { rows, presses, articles, totals, departments:departments.map(item => ({...item,
    oeeWeight:ratio(item.totals.required, totals.required),
    dleWeight:ratio(item.totals.labor, totals.labor),
    rejectsWeight:ratio(item.totals.total, totals.total),
  })) };
}
