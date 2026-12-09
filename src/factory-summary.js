import { aggregate, ratio } from './domain.js';

// Weight department OEE by good quantities, and DLE by actual labor hours.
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
  const oeeDepartments = departments.filter(item => item.totals.trs != null && item.totals.good > 0);
  const oeeQuantity = oeeDepartments.reduce((sum, item) => sum + item.totals.good, 0);
  const oeeWeightedSum = oeeDepartments.reduce((sum, item) => sum + item.totals.trs * item.totals.good, 0);
  totals.trs = ratio(oeeWeightedSum, oeeQuantity);
  return { rows, presses, articles, totals, oeeQuantity, oeeWeightedSum, departments:departments.map(item => ({...item,
    oeeWeight:ratio(item.totals.trs == null ? 0 : item.totals.good, oeeQuantity),
    dleWeight:ratio(item.totals.labor, totals.labor),
    rejectsWeight:ratio(item.totals.total, totals.total),
  })) };
}
