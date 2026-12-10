import { unplannedTypesFor } from "./losses.js";
import { t as translate } from "./i18n.js";
import { aggregate, calculate, ratio, machineCount } from "./domain.js";
import { isSortingOnly } from './sorting.js';

// Only compare production and planning on the same records. A missing plan is
// different from an explicit zero, and must not inflate the completion rate.
export function planningRate(rows) {
  rows = rows.filter(r => !isSortingOnly(r));
  const plannedRows = rows.filter(r => r.planned_qty != null);
  const planned = plannedRows.reduce((sum, r) => sum + r.planned_qty, 0);
  const actual = plannedRows.reduce((sum, r) => sum + r.good_qty, 0);
  return {
    planned,
    actual,
    count: plannedRows.length,
    missing: rows.length - plannedRows.length,
    rate: ratio(actual, planned)
  };
}
export function trsLosses(rows) {
  const UNPLANNED_TYPES = unplannedTypesFor(rows[0]?.department);
  const totals = {
    ...Object.fromEntries(UNPLANNED_TYPES.map(([key]) => [key, 0])),
    speed: 0,
    quality: 0
  };
  let speedGain = 0;
  for (const r of rows) {
    if (isSortingOnly(r)) continue;
    const c = calculate(r);
    for (const [key, type] of UNPLANNED_TYPES) totals[key] += (Number(r[type.field]) || 0) * machineCount(r);
    const speed = c.machineRuntime - c.total * r.cycle_seconds / 60;
    totals.speed += Math.max(0, speed);
    speedGain += Math.max(0, -speed);
    totals.quality += c.rejects * r.cycle_seconds / 60;
    if (c.blocked>0) totals.blocked=(totals.blocked || 0)+c.blocked*r.cycle_seconds/60;
  }
  const labels = {
    ...Object.fromEntries(UNPLANNED_TYPES.map(([key, type]) => [key, [type.label, type.color]])),
    speed: [translate("Pertes de cadence"), "#487ac3"],
    quality: [translate("Rebuts"), "#8b6bc0"],
    blocked: [translate("Pièces bloquées"), "#c65362"]
  };
  const total = Object.values(totals).reduce((sum, value) => sum + value, 0);
  const items = Object.entries(totals).map(([key, minutes]) => ({
    key,
    name: labels[key][0],
    color: labels[key][1],
    minutes,
    share: total > 0 ? minutes / total : 0
  }));
  return {
    items,
    total,
    speedGain
  };
}
export function curveSeries(rows, presses) {
  rows = rows.filter(r => !isSortingOnly(r));
  if (!rows.length) return {
    days: [],
    machines: []
  };
  const byDate = new Map();
  const pressIds = new Set();
  for (const row of rows) {
    if (!byDate.has(row.date)) byDate.set(row.date, []);
    byDate.get(row.date).push(row);
    pressIds.add(row.press_id);
  }
  const machines = presses.filter(p => pressIds.has(p.id)).map(p => ({
    ...p,
    key: "press_" + p.id
  }));
  const dates = [...byDate.keys()].sort();
  const days = [];
  // Rest days and other dates without an entry have no point on the curves.
  // A Sunday with an entry remains a real production day.
  for (const date of dates) {
    const selected = byDate.get(date);
    const totals = aggregate(selected);
    const plan = planningRate(selected);
    const point = {
      date,
      trs: totals.trs,
      dle: totals.dle,
      planning: plan.rate,
      planned: plan.planned,
      actual: plan.actual,
      count: selected.length
    };
    for (const machine of machines) point[machine.key] = aggregate(selected.filter(r => r.press_id === machine.id)).trs;
    days.push(point);
  }
  return {
    days,
    machines
  };
}
