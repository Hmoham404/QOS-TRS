import { hourSlots, mergeHourly } from './hourly.js';
import { ratio } from './domain.js';

// A missing hour stays absent. Planning is the explicit shift plan distributed
// proportionally across its clock slots, including a partial last hour.
export function hourlyEvolution(record) {
  const log = new Map(mergeHourly([], record.hourly_log || []).map(h => [h.slot,h]));
  const duration = Number(record.shift_duration_min ?? record.opening_min) || 480;
  const hasPlan = record.planned_qty != null && record.planned_qty !== '' && Number.isFinite(Number(record.planned_qty)) && Number(record.planned_qty) >= 0;
  return hourSlots(record).map(slot => {
    const hour = log.get(slot.slot);
    const rejects = hour ? Number(hour.startup_rejects || 0) + Number(hour.production_rejects || 0) : null;
    const good = hour ? Number(hour.good_qty || 0) : null;
    const total = hour ? good + rejects : null;
    const rate = hour ? ratio(rejects, total) : null;
    const minutes = Math.min(60, duration - slot.slot * 60);
    return {...slot, label:`${slot.start}–${slot.end}`, entered:Boolean(hour), good, rejects, total,
      rejectRate:rate == null ? null : rate * 100,
      planned:hasPlan ? Number(record.planned_qty) * minutes / duration : null,
    };
  });
}

export function hourlyPointStatus(point, metric, rejectLimit = 7) {
  if (metric === 'production') return point.good == null || point.planned == null ? 'neutral' : point.good >= point.planned ? 'good' : 'bad';
  return point.rejectRate == null ? 'neutral' : point.rejectRate <= rejectLimit ? 'good' : 'bad';
}

export const rejectLimitKey = department => `qos-hourly-reject-limit:${department || 'injection'}`;
export function readRejectLimit(department, storage = globalThis.localStorage) {
  try {
    const stored = storage.getItem(rejectLimitKey(department));
    const value = stored == null || stored === '' ? 7 : Number(stored);
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 7;
  } catch { return 7; }
}
