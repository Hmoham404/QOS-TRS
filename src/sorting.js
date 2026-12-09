import { EXTRA_LOSS_FIELDS } from './losses.js';

// A sorting shift has no production time, output, production labor or stops.
// The opening is entirely outside required production time. This representation
// also keeps SQL metrics neutral on databases already using sorting_hours.
export function isSortingOnly(row) {
  return Number(row.sorting_hours) > 0 && Number(row.opening_min) > 0 &&
    Number(row.planned_min) === Number(row.opening_min) &&
    ['good_qty', 'startup_rejects', 'production_rejects', 'labor_hours',
      'breakdown_min', 'startup_min', 'changeover_min', ...EXTRA_LOSS_FIELDS]
      .every(key => Number(row[key] ?? 0) === 0) &&
    !(Number(row.planned_qty) > 0) &&
    !(Number(row.operator_count) * Number(row.labor_duration_hours) > 0) && !row.timeline_complete;
}

// Optional sorting results (migration 20). They never change the sorting predicate.
export const SORTING_FIELDS = ['sorting_operators', 'sorting_good_qty', 'sorting_rejects'];
export function sortingLaborTotals(groups) {
  const totals = groups.reduce((sum, group) => ({
    sorting_operators: sum.sorting_operators + (Number(group.operators) || 0),
    sorting_hours: sum.sorting_hours + (Number(group.operators) || 0) * (Number(group.hours) || 0),
  }), {sorting_operators: 0, sorting_hours: 0});
  return {...totals, sorting_hours:Math.round(totals.sorting_hours * 1000000) / 1000000};
}
// Ungrouped sorting entries represent one team: MOD × hours per operator.
// Explicit groups already contain their individual durations; never multiply
// their saved total by MOD again. Entries without MOD retain their known hours.
export function sortingLaborGroups(row) {
  if (Array.isArray(row.sorting_labor) && row.sorting_labor.length) return row.sorting_labor;
  if (isSortingOnly(row) && Number(row.sorting_operators) > 0 && Number(row.sorting_hours) > 0)
    return [{operators:Number(row.sorting_operators),hours:Number(row.sorting_hours)}];
  return null;
}
export function sortingHoursTotal(row) {
  const groups = sortingLaborGroups(row);
  return groups ? sortingLaborTotals(groups).sorting_hours : row.sorting_hours == null || row.sorting_hours === '' ? null : Number(row.sorting_hours);
}
export function normalizeSortingLabor(row) {
  if (row.sorting_labor != null) return row;
  const groups = sortingLaborGroups(row);
  return groups ? {...row,sorting_labor:groups,...sortingLaborTotals(groups)} : row;
}
export function sortingLaborErrors(row) {
  if (row.sorting_labor == null) return [];
  if (!Array.isArray(row.sorting_labor) || !row.sorting_labor.length || row.sorting_labor.length > 100 ||
    row.sorting_labor.some(g => !g || !Number.isInteger(g.operators) || g.operators < 1 || g.operators > 100000 ||
      !Number.isFinite(g.hours) || g.hours <= 0 || g.hours > 24)) return ['Renseignez pour chaque groupe un nombre entier d’opérateurs et une durée supérieure à 0 et au plus 24 h.'];
  const totals = sortingLaborTotals(row.sorting_labor);
  return totals.sorting_operators !== row.sorting_operators || !Number.isFinite(row.sorting_hours) || Math.abs(totals.sorting_hours - row.sorting_hours) > 0.000001
    ? ['Les totaux du tri doivent correspondre aux groupes d’opérateurs.'] : [];
}
export function sortedQty(row) {
  return row.sorting_good_qty == null || row.sorting_rejects == null ? null : Number(row.sorting_good_qty) + Number(row.sorting_rejects);
}

export function sortingRecord(row) {
  return {
    ...row,
    ...Object.fromEntries([...EXTRA_LOSS_FIELDS, 'breakdown_min', 'startup_min',
      'changeover_min', 'good_qty', 'startup_rejects', 'production_rejects', 'labor_hours'].map(key => [key, 0])),
    planned_min: row.opening_min, planned_qty: null,
    operator_count: null, labor_duration_hours: null,
    timeline_complete: false, stop_events: [],
  };
}

