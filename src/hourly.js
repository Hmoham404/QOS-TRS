// Hourly operator entry. Each hour is kept in production_records.hourly_log and
// the shift totals (quantities, rejects, losses) are always the sum of the hours.
import { unplannedTypesFor, UNPLANNED_TYPES, extraLossDefaults } from './losses.js';
import { defaultStart } from './analytics.js';
import { readShiftTime, hasShiftBreakdown, shiftOpeningMinutes, DEFAULT_SHIFT_TIME, SHIFT_BREAK_FIELDS } from './shift-time.js';
import { isSortingOnly } from './sorting.js';
import { blockedDecisions } from './blocked-resolution.js';
import { departmentConfig } from './departments.js';

export const MAX_HOURS = 24;
export const HOUR_QTY_FIELDS = ['good_qty', 'startup_rejects', 'production_rejects'];
const NOTE_LIMIT = 300;
const pad = n => String(n).padStart(2, '0');
const localDate = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const minutesOf = time => { const [h, m] = String(time || '06:00').split(':').map(Number); return h * 60 + m; };
const clock = minutes => { const m = ((minutes % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };

/** Shift in progress: 06–14 Matin, 14–22 Après-Midi, 22–06 Nuit (attached to the start date). */
export function currentShift(now = new Date()) {
  const h = now.getHours();
  if (h >= 6 && h < 14) return { date: localDate(now), shift: 'Matin' };
  if (h >= 14 && h < 22) return { date: localDate(now), shift: 'Après-Midi' };
  const start = new Date(now);
  if (h < 6) start.setDate(start.getDate() - 1);
  return { date: localDate(start), shift: 'Nuit' };
}

export function hourSlots(record) {
  const duration = Number(record.shift_duration_min ?? record.opening_min) || 480;
  const count = Math.min(MAX_HOURS, Math.max(1, Math.ceil(duration / 60)));
  const start = minutesOf(record.shift_start || defaultStart(record.shift));
  // The last hour stops at the end of the shift (e.g. 06:00–14:30 ends with 14:00–14:30).
  return Array.from({ length: count }, (_, slot) => ({ slot, start: clock(start + slot * 60), end: clock(start + Math.min((slot + 1) * 60, duration)) }));
}

/** Index of the hour running now, or null outside the shift (or on another day). */
export function currentSlot(record, now = new Date()) {
  const startMin = minutesOf(record.shift_start || defaultStart(record.shift));
  const [y, mo, d] = record.date.split('-').map(Number);
  const start = new Date(y, mo - 1, d, Math.floor(startMin / 60), startMin % 60);
  const slot = Math.floor((now - start) / 3600000);
  return slot >= 0 && slot < hourSlots(record).length ? slot : null;
}

/** Minutes from start to end, crossing midnight if needed (22:00 → 06:00 = 480). */
export function shiftDuration(start, end) {
  if (!/^\d{2}:\d{2}$/.test(start || '') || !/^\d{2}:\d{2}$/.test(end || '')) return 0;
  return ((minutesOf(end) - minutesOf(start)) % 1440 + 1440) % 1440;
}
export const shiftEndTime = (start, durationMin) => clock(minutesOf(start) + Number(durationMin));

/** Shift start/end chosen by the operator: slots, opening time and labour duration follow. */
export function withShiftTime(record, start, end) {
  const duration = shiftDuration(start, end);
  if (!duration) return record;
  const breaks = hasShiftBreakdown(record) ? {} : Object.fromEntries(SHIFT_BREAK_FIELDS.map(key => [key, DEFAULT_SHIFT_TIME[key]]));
  const next = { ...record, ...breaks, shift_start: start, shift_duration_min: duration };
  next.opening_min = shiftOpeningMinutes(next);
  if (next.operator_count != null) next.labor_duration_hours = duration / 60;
  return next;
}
export function shiftTimeError(record, start, end) {
  const duration = shiftDuration(start, end);
  if (!duration) return 'Renseignez le début et la fin du poste.';
  if (!(withShiftTime(record, start, end).opening_min > 0)) return 'Le poste est plus court que les pauses, réunion et 5S.';
  return null;
}

export const emptyHour = slot => ({ slot, good_qty: 0, startup_rejects: 0, production_rejects: 0, stops: {}, note: '' });
export const hourStopMinutes = hour => Object.values(hour.stops || {}).reduce((s, v) => s + (Number(v) || 0), 0);

export function hourErrors(hour, department = 'injection') {
  const errors = [];
  if (!Number.isInteger(hour.slot) || hour.slot < 0 || hour.slot >= MAX_HOURS) errors.push('Heure invalide.');
  if (HOUR_QTY_FIELDS.some(k => !Number.isInteger(hour[k]) || hour[k] < 0)) errors.push('Les quantités doivent être des nombres entiers positifs ou nuls.');
  const allowed = new Set(unplannedTypesFor(department).map(([, type]) => type.field));
  for (const [field, value] of Object.entries(hour.stops || {})) {
    if (!allowed.has(field)) errors.push('Cette cause de perte ne concerne pas ce département.');
    else if (!Number.isFinite(value) || value < 0) errors.push('Les minutes d’arrêt doivent être positives ou nulles.');
  }
  if (hourStopMinutes(hour) > 60) errors.push('Une heure ne peut pas compter plus de 60 minutes d’arrêt.');
  if (typeof hour.note !== 'string' || hour.note.length > NOTE_LIMIT) errors.push('Le commentaire de l’heure est limité à 300 caractères.');
  return [...new Set(errors)];
}

/** Server hours stay; hours changed on this device replace the same slot. */
export function mergeHourly(base = [], changed = []) {
  const bySlot = new Map((base || []).map(h => [h.slot, h]));
  for (const hour of changed) bySlot.set(hour.slot, hour);
  return [...bySlot.values()].sort((a, b) => a.slot - b.slot);
}

/** A record can be driven by hours if it already is, or if nothing was entered in it yet. */
export function canUseHourly(record) {
  if (!record) return true;
  if (isSortingOnly(record)) return false;
  if (record.hourly_log?.length) return true;
  if (record.timeline_complete) return false;
  const untouched = HOUR_QTY_FIELDS.every(k => !Number(record[k])) && UNPLANNED_TYPES.every(([, type]) => !Number(record[type.field]));
  return untouched;
}

export function applyHourly(record, log) {
  const hours = mergeHourly([], log);
  const next = { ...record, hourly_log: hours, timeline_complete: false, stop_events: [] };
  for (const k of HOUR_QTY_FIELDS) next[k] = hours.reduce((s, h) => s + (Number(h[k]) || 0), 0);
  const decisions=blockedDecisions(record.notes);
  next.good_qty+=decisions.reduce((sum,item)=>sum+item.good,0);
  next.production_rejects+=decisions.reduce((sum,item)=>sum+item.rejects,0);
  for (const [, type] of UNPLANNED_TYPES) next[type.field] = hours.reduce((s, h) => s + (Number(h.stops?.[type.field]) || 0), 0);
  const slots = hourSlots(next);
  const notes = hours.filter(h => h.note?.trim()).map(h => `${slots[h.slot]?.start ?? h.slot}–${slots[h.slot]?.end ?? ''} · ${h.note.trim()}`);
  const decisionNotes=decisions.map(item=>item.line).join('\n');
  const hourlyNotes=notes.join('\n').slice(0,Math.max(0,4000-decisionNotes.length-(decisionNotes?1:0)));
  next.notes = [hourlyNotes,decisionNotes].filter(Boolean).join('\n');
  return next;
}

/** Same rules as the full entry form: cycle and standard come from the article at creation. */
export function newShiftRecord({ data, department = 'injection', scope, date, shift, press_id, article_id, operator_count, planned_qty, storage = globalThis.localStorage }) {
  const article = data.articles.find(a => a.id === article_id);
  const config = departmentConfig(department);
  const shiftTime = readShiftTime(scope, storage);
  return {
    ...extraLossDefaults(),
    ...shiftTime,
    id: crypto.randomUUID(),
    department,
    date, shift, press_id, article_id,
    breakdown_min: 0, startup_min: 0, changeover_min: 0,
    good_qty: 0, startup_rejects: 0, production_rejects: 0,
    planned_qty: planned_qty === '' || planned_qty == null ? null : Number(planned_qty),
    operator_count: Number(operator_count),
    labor_duration_hours: shiftTime.shift_duration_min / 60,
    labor_hours: 0,
    work_order: '',
    sorting_hours: null,
    notes: '',
    source: 'web',
    source_row: null,
    shift_start: defaultStart(shift),
    timeline_complete: false,
    stop_events: [],
    hourly_log: [],
    cycle_seconds: article ? article.mold_cycle_seconds / article.cavities : 0,
    standard_seconds: article?.standard_seconds || 0,
    standard_operators: article?.standard_operators ?? null,
    trs_target: article?.trs_target ?? (department !== 'injection' ? config.trs : null),
    dle_target: article?.dle_target ?? (department !== 'injection' ? config.dle : null),
  };
}

/** Theoretical pieces per hour from the article cycle (seconds per piece). */
export const hourlyTarget = cycleSeconds => cycleSeconds > 0 ? Math.floor(3600 / cycleSeconds) : null;
