import { EXTRA_LOSS_FIELDS, unplannedMinutes, UNPLANNED_TYPES, unplannedTypesFor } from './losses.js';
import { validateTimeline } from './analytics.js';
import { DEPARTMENT_IDS } from './departments.js';
import { getLocale } from './i18n.js';
import { shiftTimeErrors } from './shift-time.js';
import { isSortingOnly, sortingLaborErrors, sortingHoursTotal } from './sorting.js';
export const SHIFTS = ['Matin', 'Après-Midi', 'Nuit'];
export const numericFields = [...EXTRA_LOSS_FIELDS, 'opening_min', 'planned_min', 'breakdown_min', 'startup_min', 'changeover_min', 'good_qty', 'startup_rejects', 'production_rejects', 'labor_hours'];
export const laborHours = r => r.operator_count != null && r.labor_duration_hours != null
  ? Number(r.operator_count) * Number(r.labor_duration_hours) : Number(r.labor_hours) || 0;
export const ratio = (a, b) => b > 0 ? a / b : null;
export const machineCount = r => r.department === 'screen-printing' ? (r.machine_count ?? 1) : 1;
export function calculate(r) {
  r = {
    ...r,
    ...Object.fromEntries(numericFields.map(k => [k, Number(r[k]) || 0]))
  };
  const required = r.opening_min - r.planned_min;
  const runtime = required - unplannedMinutes(r);
  const machines = machineCount(r);
  const rejects = r.startup_rejects + r.production_rejects;
  const blocked = Number(r.blocked_qty) || 0;
  const total = r.good_qty + rejects + blocked;
  const earned = r.standard_seconds * r.good_qty / 3600;
  return {
    required,
    runtime,
    machineRequired: required * machines,
    machineRuntime: runtime * machines,
    total,
    rejects,
    blocked,
    availability: ratio(runtime, required),
    performance: ratio(total * r.cycle_seconds, required * machines * 60),
    quality: ratio(r.good_qty, total),
    trs: ratio(r.good_qty * r.cycle_seconds, required * machines * 60),
    earned,
    labor: laborHours(r),
    dle: ratio(earned, laborHours(r))
  };
}
export function aggregate(rows) {
  const sum = {
    required: 0,
    runtime: 0,
    total: 0,
    good: 0,
    rejects: 0,
    ideal: 0,
    goodIdeal: 0,
    earned: 0,
    labor: 0,
    sorting: 0,
    sortingCount: 0,
    sortingOperators: 0,
    sortingGood: 0,
    sortingRejects: 0,
    sortingQtyCount: 0,
    blocked: 0,
    planned: 0,
    unplanned: 0,
    ...Object.fromEntries(UNPLANNED_TYPES.map(([key]) => [key, 0]))
  };
  for (const r of rows) {
    if (isSortingOnly(r)) {
      sum.sorting += sortingHoursTotal(r);
      sum.sortingCount++;
      sum.sortingOperators += Number(r.sorting_operators) || 0;
      if (r.sorting_good_qty != null) {
        sum.sortingGood += Number(r.sorting_good_qty);
        sum.sortingRejects += Number(r.sorting_rejects) || 0;
        sum.sortingQtyCount++;
      }
      continue;
    }
    const c = calculate(r);
    sum.required += c.machineRequired;
    sum.runtime += c.machineRuntime;
    sum.total += c.total;
    sum.good += r.good_qty;
    sum.rejects += c.rejects;
    sum.ideal += c.total * r.cycle_seconds;
    sum.goodIdeal += r.good_qty * r.cycle_seconds;
    sum.earned += c.earned;
    sum.labor += c.labor;
    sum.blocked += Number(r.blocked_qty) || 0;
    if (r.sorting_hours != null) {
      sum.sorting += sortingHoursTotal(r);
      sum.sortingCount++;
    }
    sum.planned += r.planned_min;
    sum.unplanned += unplannedMinutes(r);
    for (const [key, type] of UNPLANNED_TYPES) sum[key] += Number(r[type.field]) || 0;
  }
  return {
    ...sum,
    availability: ratio(sum.runtime, sum.required),
    performance: ratio(sum.ideal, sum.required * 60),
    quality: ratio(sum.good, sum.total),
    trs: ratio(sum.goodIdeal, sum.required * 60),
    dle: ratio(sum.earned, sum.labor)
  };
}
export function validateRecord(r) {
  const errors = sortingLaborErrors(r);
  if (r.machine_count != null && (r.department !== 'screen-printing' || !Number.isInteger(r.machine_count) || r.machine_count < 1 || r.machine_count > 4)) errors.push('Le nombre de machines de Décoration doit être un entier de 1 à 4.');
  if (r.sorting_hours != null && (!Number.isFinite(r.sorting_hours) || r.sorting_hours < 0 || r.sorting_hours > 1000000)) errors.push('Les heures de tri doivent être comprises entre 0 et 1 000 000.');
  for (const [key, max] of [['sorting_operators', 100000], ['sorting_good_qty', 100000000], ['sorting_rejects', 100000000], ['blocked_qty', 100000000]])
    if (r[key] != null && (!Number.isInteger(r[key]) || r[key] < 0 || r[key] > max)) { errors.push(key === 'blocked_qty' ? 'La quantité bloquée doit être un entier positif ou nul.' : 'Les quantités et l’effectif du tri doivent être des entiers positifs ou nuls.'); break; }
  if ((r.operator_count != null) !== (r.labor_duration_hours != null) ||
      (r.operator_count != null && (!Number.isInteger(r.operator_count) || r.operator_count < 0 || r.operator_count > 100000 || !Number.isFinite(r.labor_duration_hours) || r.labor_duration_hours < 0 || r.labor_duration_hours > 24)))
    errors.push('Renseignez un effectif MOD entier positif ou nul et une durée de travail entre 0 et 24 heures.');
  if (r.work_order != null && (typeof r.work_order !== 'string' || r.work_order.length > 100)) errors.push('Le numéro OF est limité à 100 caractères.');
  if (r.department != null && !DEPARTMENT_IDS.includes(r.department)) errors.push('Département inconnu.');
  if (r.department && r.department !== 'injection') {
    const allowed = new Set(unplannedTypesFor(r.department).map(([, type]) => type.field));
    if (UNPLANNED_TYPES.some(([, type]) => !allowed.has(type.field) && Number(r[type.field] ?? 0) !== 0)) errors.push('Cette cause de perte ne concerne pas ce département.');
  }
  if (r.planned_qty != null && (!Number.isInteger(r.planned_qty) || r.planned_qty < 0 || r.planned_qty > 2147483647)) errors.push('La quantité planifiée doit être un entier positif ou nul, au maximum 2 147 483 647.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || Number.isNaN(Date.parse(r.date)) || new Date(r.date).toISOString().slice(0, 10) !== r.date) errors.push('Choisissez une date valide.');
  if (!SHIFTS.includes(r.shift)) errors.push('Choisissez un poste.');
  if (!r.press_id || !r.article_id) errors.push('Choisissez une presse et un article.');
  if (numericFields.some(k => !Number.isFinite(EXTRA_LOSS_FIELDS.includes(k) ? r[k] ?? 0 : r[k]) || r[k] < 0)) errors.push('Les valeurs doivent être des nombres positifs ou nuls.');
  if (['good_qty', 'startup_rejects', 'production_rejects'].some(k => !Number.isInteger(r[k]))) errors.push('Les quantités doivent être entières.');
  if (!(r.opening_min > 0 && r.opening_min <= 1440)) errors.push('Le temps d’ouverture doit être compris entre 1 et 1 440 minutes.');
  if (r.planned_min + unplannedMinutes(r) > r.opening_min) errors.push('Le total des arrêts dépasse le temps d’ouverture.');
  if (!(r.cycle_seconds > 0 && r.standard_seconds > 0)) errors.push('Le cycle et le temps standard doivent être supérieurs à zéro.');
  const c = calculate(r);
  if (c.runtime === 0 && c.total > 0) errors.push('Une production nécessite un temps machine supérieur à zéro.');
  return [...errors, ...shiftTimeErrors(r), ...validateTimeline(r)];
}
export const recordKey = (r, activity = isSortingOnly(r) ? 'sorting' : 'production') => [r.date, r.shift, r.press_id, r.article_id, activity].join('|');
const numberFormats = new Map(), dateFormats = new Map();
export const formatNumber = (n, digits = 0) => {
  if (n == null) return '—';
  const locale = getLocale(), key = `${locale}:${digits}`;
  if (!numberFormats.has(key)) numberFormats.set(key, new Intl.NumberFormat(locale, {maximumFractionDigits:digits,minimumFractionDigits:digits}));
  return numberFormats.get(key).format(n);
};
export const percent = n => n == null ? '—' : `${formatNumber(n * 100, 1)} %`;
export const dateLabel = date => {
  const locale = getLocale();
  if (!dateFormats.has(locale)) dateFormats.set(locale, new Intl.DateTimeFormat(locale, {day:'2-digit',month:'short'}));
  return dateFormats.get(locale).format(new Date(date + 'T12:00:00'));
};
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
