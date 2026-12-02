// Saisie opérateur heure par heure : page /operateur (PWA) et APK « QOS Opérateur ».
// Les heures sont gardées sur l'appareil jusqu'à leur enregistrement dans le relevé du poste.
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Activity, ArrowLeft, Check, Clock3, CloudOff, Download, Plus, RefreshCw, Save, Trash2, Users, X } from 'lucide-react';
import { t as translate, LANGUAGES, setLanguage } from './i18n.js';
import useLanguage from './useLanguage.js';
import { Flag } from './LanguageSelector.jsx';
import { loadData, saveRecord, dataScope, configError } from './data.js';
import { DEPARTMENT_CONFIG, DEPARTMENT_IDS, departmentScope } from './departments.js';
import { departmentText } from './DepartmentContext.jsx';
import { DEPARTMENTS } from './DepartmentSwitcher.jsx';
import { unplannedTypesFor } from './losses.js';
import { SHIFTS, calculate, percent, formatNumber as num, recordKey } from './domain.js';
import { overlapError } from './daily.js';
import { isSortingOnly } from './sorting.js';
import { subscribe, getSnapshot, install } from './pwa.js';
import {
  currentShift, hourSlots, currentSlot, emptyHour, hourErrors, hourStopMinutes,
  mergeHourly, canUseHourly, applyHourly, newShiftRecord, hourlyTarget, HOUR_QTY_FIELDS,
} from './hourly.js';
import './operator.css';

const storageKey = 'qos-operator-v1:' + encodeURIComponent(dataScope);
const isNetworkError = error => !navigator.onLine || /Failed to fetch|fetch failed|NetworkError|Load failed|Hors connexion|injoignable/i.test(error?.message || '');
const findShiftRecord = (data, s) => data.records.find(r => !isSortingOnly(r) && recordKey(r, 'production') === recordKey(s, 'production'));
const identity = s => [s.department, s.date, s.shift, s.press_id, s.article_id].join('|');
const plannedValue = v => v === '' || v == null ? null : Number(v);

// A session is one shift (department, date, shift) followed on one or several machines.
// Each machine keeps its own record and its own queue of unsent hours.
function normalizeSession(value) {
  if (!value || typeof value !== 'object') return null;
  if (Array.isArray(value.machines)) return value.machines.length ? { ...value, active: value.machines.some(m => m.press_id === value.active) ? value.active : value.machines[0].press_id } : null;
  if (!value.press_id) return null;
  // Single-machine session saved by the first version.
  const { press_id, article_id, operator_count, planned_qty, record_id, pending, parked, ...shift } = value;
  return { ...shift, parked: parked || {}, active: press_id, machines: [{ press_id, article_id, operator_count, planned_qty, record_id, pending: pending || [] }] };
}
const readSession = () => { try { return normalizeSession(JSON.parse(localStorage.getItem(storageKey))); } catch { return null; } };
const writeSession = session => {
  try { session ? localStorage.setItem(storageKey, JSON.stringify(session)) : localStorage.removeItem(storageKey); return true; }
  catch { return false; }
};
const machineSession = (session, machine) => ({ department: session.department, date: session.date, shift: session.shift, ...machine });
const pendingCount = session => (session?.machines || []).reduce((n, m) => n + (m.pending?.length || 0), 0);
// Unsent hours of machines no longer followed are parked on this device and restored when the shift comes back.
function switchSession(previous, form) {
  const parked = { ...(previous?.parked || {}) };
  for (const machine of previous?.machines || []) if (machine.pending?.length) parked[identity(machineSession(previous, machine))] = { record_id: machine.record_id, pending: machine.pending };
  const machines = form.machines.map(machine => {
    const key = identity(machineSession(form, machine));
    const restored = parked[key];
    delete parked[key];
    return { ...machine, record_id: restored?.record_id, pending: restored?.pending || [] };
  });
  return { department: form.department, date: form.date, shift: form.shift, machines, active: machines[0].press_id, parked };
}
const equipmentLabel = department => departmentText('Presse', department);
const articleLabel = department => departmentText('Code moule / article', department);

function NumberField({ label, value, onChange, unit, autoFocus }) {
  return <label className="op-field">
    <span>{label}</span>
    <div className="op-number">
      <button type="button" aria-label={translate('Moins')} onClick={() => onChange(Math.max(0, (Number(value) || 0) - 1))}>−</button>
      <input type="number" inputMode="numeric" min="0" step="1" autoFocus={autoFocus} value={value}
        onFocus={e => e.target.select()}
        onChange={e => onChange(e.target.value === '' ? '' : Math.max(0, Math.floor(Number(e.target.value))))} />
      <button type="button" aria-label={translate('Plus')} onClick={() => onChange((Number(value) || 0) + 1)}>+</button>
    </div>
    {unit && <small>{unit}</small>}
  </label>;
}

function LanguageBar() {
  const language = useLanguage();
  return <div className="op-languages" role="group" aria-label={translate('Traduction')}>
    {LANGUAGES.map(l => <button key={l.code} type="button" lang={l.code} aria-label={l.name} title={l.name} aria-pressed={language === l.code} onClick={() => setLanguage(l.code)}><span className="op-flag"><Flag code={l.code} /></span>{l.short}</button>)}
  </div>;
}

function InstallButton() {
  const pwa = useSyncExternalStore(subscribe, getSnapshot);
  if (pwa.installed || !pwa.installPrompt || /QOSAndroid\//.test(navigator.userAgent)) return null;
  return <button type="button" className="op-btn ghost" onClick={() => install().catch(() => {})}><Download size={16} />{translate('Installer l’application')}</button>;
}

function Setup({ initial, onStart, onDepartment }) {
  const now = currentShift();
  const [form, setForm] = useState(() => ({
    department: initial?.department || 'injection',
    machines: (initial?.machines || []).map(({ press_id, article_id, operator_count, planned_qty }) => ({ press_id, article_id, operator_count: operator_count ?? '', planned_qty: planned_qty ?? '' })),
    date: now.date, shift: now.shift,
  }));
  const [data, setData] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  useEffect(() => { onDepartment?.(form.department); }, [form.department, onDepartment]);
  useEffect(() => {
    let live = true; setData(null); setError('');
    loadData(form.department).then(d => live && setData(d)).catch(e => live && setError(e.message));
    return () => { live = false; };
  }, [form.department]);
  const presses = data?.presses.filter(p => p.active) || [];
  const articles = data?.articles.filter(a => a.active) || [];
  // Machines kept from the previous shift must still exist in this workshop.
  useEffect(() => {
    if (data) setForm(f => ({ ...f, machines: f.machines.filter(m => presses.some(p => p.id === m.press_id)) }));
  }, [data]); // eslint-disable-line react-hooks/exhaustive-deps
  // What already exists for the chosen date and shift, press by press.
  function pressState(pressId) {
    const rows = (data?.records || []).filter(r => r.press_id === pressId && r.date === form.date && r.shift === form.shift && !isSortingOnly(r));
    const hourly = rows.find(r => r.hourly_log?.length);
    if (hourly) return { kind: 'hourly', label: 'Par heure · {0} h', hours: hourly.hourly_log.length };
    if (rows.length) return { kind: 'full', label: 'Déjà saisi' };
    return { kind: 'free', label: 'Libre' };
  }
  // Tap to add or remove a press. The article last produced on it is proposed first.
  function togglePress(pressId) {
    setForm(f => {
      if (f.machines.some(m => m.press_id === pressId)) return { ...f, machines: f.machines.filter(m => m.press_id !== pressId) };
      const last = (data?.records || []).filter(r => r.press_id === pressId && !isSortingOnly(r) && articles.some(a => a.id === r.article_id))
        .sort((a, b) => b.date.localeCompare(a.date) || SHIFTS.indexOf(b.shift) - SHIFTS.indexOf(a.shift))[0];
      const previous = f.machines.at(-1);
      return { ...f, machines: [...f.machines, { press_id: pressId, article_id: last?.article_id || '', operator_count: previous?.operator_count ?? '', planned_qty: '' }] };
    });
  }
  const setMachine = (pressId, key, value) => setForm(f => ({ ...f, machines: f.machines.map(m => m.press_id === pressId ? { ...m, [key]: value } : m) }));
  const pressName = id => presses.find(p => p.id === id)?.name || '—';
  async function submit(e) {
    e.preventDefault();
    if (!form.machines.length) return setError('Choisissez au moins une presse.');
    for (const m of form.machines) {
      if (!m.article_id) return setError(translate('{0} : choisissez un article.', [pressName(m.press_id)]));
      if (!(m.operator_count !== '' && Number.isInteger(Number(m.operator_count)) && Number(m.operator_count) >= 0)) return setError(translate('{0} : renseignez le nombre d’opérateurs.', [pressName(m.press_id)]));
    }
    setBusy(true); setError('');
    try {
      const machines = form.machines.map(m => {
        const existing = findShiftRecord(data, { ...form, ...m });
        if (existing && !canUseHourly(existing)) throw new Error(translate('{0} : ce poste est déjà rempli dans la saisie complète. Demandez au responsable de le modifier depuis l’historique.', [pressName(m.press_id)]));
        return { ...m, operator_count: Number(m.operator_count), existing_id: existing?.id };
      });
      const next = switchSession(initial, { ...form, machines });
      next.machines = next.machines.map(({ existing_id, ...m }) => ({ ...m, record_id: existing_id || m.record_id || crypto.randomUUID() }));
      onStart(next);
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  const count = form.machines.length;
  return <form className="op-card op-setup" onSubmit={submit}>
    <h2>{translate('Début de poste')}</h2>
    <p className="op-muted">{translate('Choisissez une ou plusieurs machines. Vous remplirez ensuite chaque heure du poste.')}</p>
    <fieldset className="op-field op-departments">
      <legend>{translate('Atelier')}</legend>
      <div className="op-department-grid">
        {DEPARTMENTS.filter(d => DEPARTMENT_CONFIG[d.id]?.enabled).map(({ id, name, icon: Icon }) => <button key={id} type="button" data-department={id} className="op-department" aria-pressed={form.department === id}
          onClick={() => { if (form.department !== id) setForm(f => ({ ...f, department: id, machines: [] })); }}>
          <span className="op-department-icon"><Icon size={22} /></span><strong>{translate(name)}</strong>
        </button>)}
      </div>
    </fieldset>
    <div className="op-row">
      <label className="op-field"><span>{translate('Date de production')}</span><input type="date" required value={form.date} onChange={e => set('date', e.target.value)} /></label>
      <label className="op-field"><span>{translate('Poste')}</span><select value={form.shift} onChange={e => set('shift', e.target.value)}>{SHIFTS.map(s => <option key={s} value={s}>{translate(s)}</option>)}</select></label>
    </div>
    <fieldset className="op-field op-presses">
      <legend>{translate(equipmentLabel(form.department))} <small>{translate('plusieurs choix possibles')}</small></legend>
      {!data ? <p className="op-muted">{translate('Chargement des données…')}</p> : <>
        <div className="op-press-grid">
          {presses.map(p => {
            const state = pressState(p.id), selected = form.machines.some(m => m.press_id === p.id);
            return <button key={p.id} type="button" className={'op-press ' + state.kind} aria-pressed={selected} onClick={() => togglePress(p.id)}>
              {selected && <span className="op-press-check" aria-hidden="true"><Check size={13} /></span>}
              <strong>{p.name}</strong>
              <small>{translate(state.label, [state.hours])}</small>
            </button>;
          })}
        </div>
        {count > 0 && <div className="op-press-tools">
          <span>{translate('{0} sélectionnée(s)', [count])}</span>
          <button type="button" className="op-link" onClick={() => setForm(f => ({ ...f, machines: [] }))}>{translate('Tout désélectionner')}</button>
        </div>}
      </>}
    </fieldset>
    {count > 0 && <div className="op-machine-list">
      {form.machines.map(m => <section key={m.press_id} className="op-machine">
        <header><strong>{pressName(m.press_id)}</strong>
          <button type="button" className="op-icon" aria-label={translate('Retirer')} onClick={() => togglePress(m.press_id)}><X size={16} /></button></header>
        <label className="op-field"><span>{translate(articleLabel(form.department))}</span>
          <select required value={m.article_id} onChange={e => setMachine(m.press_id, 'article_id', e.target.value)}>
            <option value="" disabled>{translate('Choisir')}</option>
            {articles.map(a => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}
          </select></label>
        <div className="op-row">
          <label className="op-field"><span>{translate('Nombre d’opérateurs (MOD)')}</span><input type="number" inputMode="numeric" min="0" step="1" required value={m.operator_count} onChange={e => setMachine(m.press_id, 'operator_count', e.target.value)} /></label>
          <label className="op-field"><span>{translate('Quantité planifiée')} <small>{translate('facultatif')}</small></span><input type="number" inputMode="numeric" min="0" step="1" value={m.planned_qty} onChange={e => setMachine(m.press_id, 'planned_qty', e.target.value)} /></label>
        </div>
      </section>)}
    </div>}
    {error && <p className="op-error" role="alert">{translate(error)}</p>}
    <button className="op-btn primary big" disabled={busy || !data || !count}>{count > 1 ? translate('Commencer le poste · {0} presses', [count]) : translate('Commencer le poste')}</button>
  </form>;
}

function HourSheet({ slot, hour, department, target, title, onCancel, onSave }) {
  const [h, setH] = useState(() => ({ ...emptyHour(slot.slot), ...hour, stops: { ...(hour?.stops || {}) } }));
  const [cause, setCause] = useState(''), [minutes, setMinutes] = useState(''), [errors, setErrors] = useState([]);
  const types = unplannedTypesFor(department);
  const setQty = (k, v) => setH(x => ({ ...x, [k]: v }));
  function addStop() {
    const m = Number(minutes);
    if (!cause || !(m > 0)) return setErrors(['Choisissez une cause et des minutes supérieures à zéro.']);
    setH(x => ({ ...x, stops: { ...x.stops, [cause]: (Number(x.stops[cause]) || 0) + m } }));
    setCause(''); setMinutes(''); setErrors([]);
  }
  function save(e) {
    e.preventDefault();
    const clean = { ...h, ...Object.fromEntries(HOUR_QTY_FIELDS.map(k => [k, Number(h[k]) || 0])), note: h.note || '' };
    const list = hourErrors(clean, department);
    if (list.length) return setErrors(list);
    onSave(clean);
  }
  return <div className="op-sheet-backdrop" role="dialog" aria-modal="true" aria-label={`${slot.start} – ${slot.end}`}>
    <form className="op-sheet" onSubmit={save}>
      <header><button type="button" className="op-icon" aria-label={translate('Fermer')} onClick={onCancel}><X /></button>
        <div><span className="op-eyebrow">{title ? <>{title} · </> : null}{translate('Heure')}</span><h2><bdi dir="ltr">{slot.start} – {slot.end}</bdi></h2></div>
        {target != null && <span className="op-target">{translate('Objectif')}<strong>{num(target)}</strong>{translate('pcs')}</span>}</header>
      <NumberField label={translate('Quantité conforme')} value={h.good_qty} onChange={v => setQty('good_qty', v)} unit={translate('pcs')} autoFocus />
      <div className="op-row">
        <NumberField label={translate('Rebuts production')} value={h.production_rejects} onChange={v => setQty('production_rejects', v)} unit={translate('pcs')} />
        <NumberField label={translate('Rebuts démarrage / réglage')} value={h.startup_rejects} onChange={v => setQty('startup_rejects', v)} unit={translate('pcs')} />
      </div>
      <section className="op-stops">
        <h3>{translate('Arrêts pendant cette heure')} <small>{num(hourStopMinutes(h))} / 60 {translate('min')}</small></h3>
        {Object.entries(h.stops).filter(([, v]) => v > 0).map(([field, v]) => {
          const type = types.find(([, t]) => t.field === field)?.[1];
          return <div className="op-stop" key={field} style={{ '--loss-color': type?.color }}><i />{type?.label || field}<strong>{num(v)} {translate('min')}</strong>
            <button type="button" className="op-icon" aria-label={translate('Retirer')} onClick={() => setH(x => { const stops = { ...x.stops }; delete stops[field]; return { ...x, stops }; })}><Trash2 size={16} /></button></div>;
        })}
        <div className="op-add-stop">
          <select aria-label={translate('Cause de l’arrêt')} value={cause} onChange={e => setCause(e.target.value)}>
            <option value="">{translate('Cause de l’arrêt')}</option>
            {types.map(([key, type]) => <option key={key} value={type.field}>{type.label}</option>)}
          </select>
          <input type="number" inputMode="numeric" min="1" max="60" placeholder={translate('min')} aria-label={translate('Minutes d’arrêt')} value={minutes} onChange={e => setMinutes(e.target.value)} />
          <button type="button" className="op-btn" onClick={addStop}><Plus size={16} />{translate('Ajouter')}</button>
        </div>
      </section>
      <label className="op-field"><span>{translate('Commentaire')} <small>{translate('facultatif')}</small></span>
        <textarea rows={2} maxLength={300} value={h.note} onChange={e => setH(x => ({ ...x, note: e.target.value }))} /></label>
      {errors.length > 0 && <div className="op-error" role="alert">{errors.map((m, i) => <p key={i}>{translate(m)}</p>)}</div>}
      <div className="op-sheet-actions">
        <button type="button" className="op-btn" onClick={onCancel}>{translate('Annuler')}</button>
        <button className="op-btn primary big"><Save size={18} />{translate('Enregistrer l’heure')}</button>
      </div>
    </form>
  </div>;
}

const hourKey = h => h.slot + '|' + h.saved_at;
const sameShift = (a, b) => a && b && a.department === b.department && a.date === b.date && a.shift === b.shift;
const ratioClass = ratio => ratio >= .85 ? 'good' : ratio >= .6 ? 'mid' : 'low';

// One machine of the shift: totals, progress and the list of hours.
function MachineDetail({ v, onOpen }) {
  const { view, log, hours, pendingSlots, slots, now, target } = v;
  const c = calculate(view);
  const missed = slots.filter(slot => !hours.has(slot.slot) && now != null && slot.slot < now).length;
  const nextSlot = now != null ? now : slots.find(slot => !hours.has(slot.slot))?.slot;
  return <>
    <section className="op-kpis" aria-label={translate('Totaux du poste')}>
      <div><span>{translate('Conformes')}</span><strong>{num(view.good_qty)}</strong></div>
      <div><span>{translate('Rebuts')}</span><strong>{num(view.startup_rejects + view.production_rejects)}</strong></div>
      <div><span>{translate('Arrêts')}</span><strong>{num(c.required - c.runtime)}<small> {translate('min')}</small></strong></div>
      <div><span>{translate('Atteinte objectif')}</span><strong>{percent(target && log.length ? view.good_qty / (target * log.length) : null)}</strong></div>
    </section>
    <section className="op-progress" aria-label={translate('Avancement du poste')}>
      <div className="op-progress-text"><strong>{translate('{0} / {1} heures saisies', [log.length, slots.length])}</strong>
        {missed > 0 && <span className="op-missed">{translate('{0} heure(s) passée(s) à remplir', [missed])}</span>}</div>
      <div className="op-progress-bar" aria-hidden="true">{slots.map(slot => <i key={slot.slot} className={pendingSlots.has(slot.slot) ? 'pending' : hours.has(slot.slot) ? 'done' : slot.slot === now ? 'now' : ''} />)}</div>
      {nextSlot != null && <button type="button" className="op-btn primary big" onClick={() => onOpen(nextSlot)}>
        <Plus size={20} />{hours.has(nextSlot) ? translate('Corriger l’heure {0}', [slots[nextSlot].start]) : translate('Remplir l’heure {0}', [slots[nextSlot].start])}</button>}
    </section>
    <ol className="op-hours">
      {slots.map(slot => {
        const hour = hours.get(slot.slot);
        const future = now != null && slot.slot > now;
        const state = pendingSlots.has(slot.slot) ? 'pending' : hour ? 'done' : future ? 'future' : 'todo';
        const ratio = hour && target ? hour.good_qty / target : null;
        return <li key={slot.slot} className={'op-hour ' + state + (slot.slot === now ? ' now' : '')}>
          <button type="button" disabled={future} onClick={() => onOpen(slot.slot)}>
            <span className="op-hour-time"><Clock3 size={15} /><bdi dir="ltr">{slot.start} – {slot.end}</bdi>{slot.slot === now && <em>{translate('En cours')}</em>}</span>
            {hour ? <span className="op-hour-values">
              <strong>{num(hour.good_qty)}<small> {translate('pcs')}</small></strong>
              {ratio != null && <span className={'op-ratio ' + ratioClass(ratio)}>{percent(ratio)}</span>}
              {(hour.startup_rejects + hour.production_rejects) > 0 && <span>{translate('Rebuts')} {num(hour.startup_rejects + hour.production_rejects)}</span>}
              {hourStopMinutes(hour) > 0 && <span>{translate('Arrêts')} {num(hourStopMinutes(hour))} {translate('min')}</span>}
            </span> : <span className="op-hour-empty">{translate(future ? 'À venir' : 'À remplir')}</span>}
            <span className="op-hour-state" aria-hidden="true">{state === 'done' ? <Check size={18} /> : state === 'pending' ? <CloudOff size={18} /> : state === 'todo' ? <Plus size={18} /> : null}</span>
          </button>
        </li>;
      })}
    </ol>
  </>;
}

// Team leader view: one hour, every machine of the shift, saved in one tap.
function TeamHour({ views, onSave, onDetail }) {
  const slots = views[0].slots, now = views[0].now;
  const filled = slot => views.filter(v => v.hours.has(slot)).length;
  const [slot, setSlot] = useState(() => now ?? slots.find(s => filled(s.slot) < views.length)?.slot ?? 0);
  const initial = s => Object.fromEntries(views.map(v => {
    const h = v.hours.get(s);
    return [v.machine.press_id, { good_qty: h ? h.good_qty : '', production_rejects: h ? h.production_rejects : '' }];
  }));
  const [values, setValues] = useState(() => initial(slot));
  const [errors, setErrors] = useState([]);
  useEffect(() => { setValues(initial(slot)); setErrors([]); }, [slot]); // eslint-disable-line react-hooks/exhaustive-deps
  const setValue = (pressId, key, value) => setValues(x => ({ ...x, [pressId]: { ...x[pressId], [key]: value === '' ? '' : Math.max(0, Math.floor(Number(value))) } }));
  // Only machines whose values were typed or changed are saved.
  const changes = views.map(v => {
    const typed = values[v.machine.press_id] || {}, existing = v.hours.get(slot);
    const changed = existing
      ? ['good_qty', 'production_rejects'].some(k => typed[k] !== '' && Number(typed[k]) !== existing[k])
      : typed.good_qty !== '' || typed.production_rejects !== '';
    if (!changed) return null;
    const hour = { ...(existing || emptyHour(slot)), stops: { ...(existing?.stops || {}) },
      good_qty: typed.good_qty === '' ? existing?.good_qty ?? 0 : Number(typed.good_qty),
      production_rejects: typed.production_rejects === '' ? existing?.production_rejects ?? 0 : Number(typed.production_rejects) };
    return { press_id: v.machine.press_id, hour, name: v.press?.name };
  }).filter(Boolean);
  function save() {
    const list = changes.flatMap(c => hourErrors(c.hour, views[0].view.department).map(e => `${c.name} : ${translate(e)}`));
    if (list.length) return setErrors(list);
    onSave(changes.map(({ press_id, hour }) => ({ press_id, hour })));
  }
  const total = views.reduce((sum, v) => {
    const typed = values[v.machine.press_id]?.good_qty;
    return sum + (typed === '' || typed == null ? v.hours.get(slot)?.good_qty || 0 : Number(typed));
  }, 0);
  return <section className="op-card op-team">
    <header className="op-team-head">
      <div><span className="op-eyebrow">{translate('Vue équipe')}</span><h2>{translate('Toutes les presses, heure par heure')}</h2></div>
    </header>
    <div className="op-slot-chips" role="group" aria-label={translate('Heure')}>
      {slots.map(s => {
        const n = filled(s.slot), future = now != null && s.slot > now;
        return <button key={s.slot} type="button" disabled={future} aria-pressed={slot === s.slot} className={n === views.length ? 'full' : n ? 'part' : ''} onClick={() => setSlot(s.slot)}>
          <bdi dir="ltr">{s.start}</bdi><small>{n}/{views.length}</small>
        </button>;
      })}
    </div>
    <div className="op-team-table" role="table" aria-label={translate('Saisie de l’heure {0}', [slots[slot]?.start])}>
      <div className="op-team-row op-team-header" role="row">
        <span role="columnheader">{translate('Presse')}</span><span role="columnheader">{translate('Conformes')}</span><span role="columnheader">{translate('Rebuts')}</span><span role="columnheader"><span className="sr-only">{translate('Arrêts')}</span></span>
      </div>
      {views.map(v => {
        const id = v.machine.press_id, h = v.hours.get(slot), typed = values[id] || {};
        const good = typed.good_qty === '' ? null : Number(typed.good_qty);
        const ratio = good != null && v.target ? good / v.target : null;
        return <div key={id} role="row" className={'op-team-row' + (v.pendingSlots.has(slot) ? ' pending' : h ? ' done' : '')}>
          <span role="cell" className="op-team-press"><strong>{v.press?.name}</strong>
            <small>{v.article?.code}{v.target != null && <> · {translate('Objectif')} {num(v.target)}</>}</small>
            {ratio != null && <span className={'op-ratio ' + ratioClass(ratio)}>{percent(ratio)}</span>}</span>
          <span role="cell"><input type="number" inputMode="numeric" min="0" step="1" aria-label={translate('{0} : quantité conforme', [v.press?.name])} placeholder={h ? String(h.good_qty) : '0'} value={typed.good_qty} onFocus={e => e.target.select()} onChange={e => setValue(id, 'good_qty', e.target.value)} /></span>
          <span role="cell"><input type="number" inputMode="numeric" min="0" step="1" aria-label={translate('{0} : rebuts production', [v.press?.name])} placeholder={h ? String(h.production_rejects) : '0'} value={typed.production_rejects} onFocus={e => e.target.select()} onChange={e => setValue(id, 'production_rejects', e.target.value)} /></span>
          <span role="cell"><button type="button" className="op-btn op-team-stops" onClick={() => onDetail(id, slot, changes.find(c => c.press_id === id)?.hour)}>
            {translate('Arrêts')}{h && hourStopMinutes(h) > 0 && <> · {num(hourStopMinutes(h))} {translate('min')}</>}</button></span>
        </div>;
      })}
      <div className="op-team-row op-team-total" role="row"><span role="cell">{translate('Total')}</span><span role="cell"><strong>{num(total)}</strong></span><span role="cell" /><span role="cell" /></div>
    </div>
    {errors.length > 0 && <div className="op-error" role="alert">{errors.map((m, i) => <p key={i}>{m}</p>)}</div>}
    <button type="button" className="op-btn primary big" disabled={!changes.length} onClick={save}><Save size={18} />
      {changes.length ? translate('Enregistrer l’heure {0} · {1} presse(s)', [slots[slot]?.start, changes.length]) : translate('Saisissez les quantités')}</button>
  </section>;
}

function Shift({ session, setSession, onLeave }) {
  const [data, setData] = useState(null), [records, setRecords] = useState({});
  const [status, setStatus] = useState('loading'), [message, setMessage] = useState('');
  const [open, setOpen] = useState(null); // {press_id, slot, draft}
  const [mode, setMode] = useState(session.machines.length > 1 ? 'team' : 'press');
  const [, tick] = useState(0);
  const syncing = useRef(false), again = useRef(false), syncRef = useRef(null);
  const department = session.department;
  const scope = departmentScope(dataScope, department);

  const commit = useCallback(updated => {
    if (!writeSession(updated)) { setStatus('error'); setMessage('Le stockage de cet appareil est plein. Gardez cette page ouverte et réessayez.'); }
    setSession(updated);
  }, [setSession]);

  // Loads the shift once, then sends each machine's unsent hours to its own record.
  const sync = useCallback(async () => {
    if (syncing.current) { again.current = true; return; }
    syncing.current = true; setStatus('syncing');
    const current = readSession() || session;
    const problems = [], done = {};
    let offline = false;
    try {
      const fresh = await loadData(department);
      setData(fresh);
      const found = {};
      for (const m of current.machines) found[m.press_id] = findShiftRecord(fresh, machineSession(current, m)) || null;
      if (fresh.offline) offline = pendingCount(current) > 0;
      else for (const m of current.machines) {
        if (!m.pending?.length) continue;
        const name = fresh.presses.find(p => p.id === m.press_id)?.name || '';
        try {
          const existing = found[m.press_id];
          if (existing && !canUseHourly(existing)) throw new Error('Ce poste est déjà rempli dans la saisie complète. Demandez au responsable de le modifier depuis l’historique.');
          const base = existing || { ...newShiftRecord({ data: fresh, department, scope, ...machineSession(current, m) }), id: m.record_id };
          const next = applyHourly({ ...base, operator_count: m.operator_count, planned_qty: plannedValue(m.planned_qty) }, mergeHourly(base.hourly_log, m.pending));
          const overlap = overlapError(next, fresh.records);
          if (overlap) throw new Error(overlap);
          found[m.press_id] = (await saveRecord(next, department)) || next;
          done[m.press_id] = new Set(m.pending.map(hourKey));
        } catch (error) {
          if (isNetworkError(error)) { offline = true; break; }
          problems.push((name ? name + ' : ' : '') + translate(error.message));
        }
      }
      setRecords(found);
      // Hours typed during the save stay pending.
      const latest = readSession();
      if (Object.keys(done).length && sameShift(latest, current))
        commit({ ...latest, machines: latest.machines.map(m => done[m.press_id] ? { ...m, pending: m.pending.filter(h => !done[m.press_id].has(hourKey(h))) } : m) });
      const left = pendingCount(readSession() || current);
      setMessage(problems.join('\n'));
      setStatus(problems.length ? 'error' : offline ? 'offline' : left ? 'pending' : Object.keys(done).length ? 'saved' : 'ready');
    } catch (error) {
      if (isNetworkError(error)) setStatus('offline');
      else { setStatus('error'); setMessage(error.message); }
    } finally {
      syncing.current = false;
      if (again.current) { again.current = false; syncRef.current?.(); }
    }
  }, [department, scope, session, commit]);
  syncRef.current = sync;

  useEffect(() => { sync(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const retry = () => { if (document.visibilityState === 'visible') syncRef.current(); };
    window.addEventListener('online', retry); document.addEventListener('visibilitychange', retry);
    const timer = setInterval(() => { tick(n => n + 1); if (navigator.onLine && document.visibilityState === 'visible') syncRef.current(); }, 60000);
    return () => { window.removeEventListener('online', retry); document.removeEventListener('visibilitychange', retry); clearInterval(timer); };
  }, []);

  const views = useMemo(() => !data ? [] : session.machines.map(m => {
    const base = records[m.press_id] || newShiftRecord({ data, department, scope, ...machineSession(session, m) });
    const log = mergeHourly(base.hourly_log, m.pending || []);
    const view = applyHourly({ ...base, operator_count: m.operator_count }, log);
    return {
      machine: m, view, log,
      press: data.presses.find(p => p.id === m.press_id), article: data.articles.find(a => a.id === m.article_id),
      hours: new Map(log.map(h => [h.slot, h])), pendingSlots: new Set((m.pending || []).map(h => h.slot)),
      slots: hourSlots(view), now: currentSlot(view), target: hourlyTarget(view.cycle_seconds),
    };
  }), [data, records, session, department, scope]);

  if (!views.length) return <div className="op-card op-center">{status === 'error' ? <p className="op-error">{translate(message)}</p> : <><RefreshCw className="op-spin" />{translate('Chargement des données…')}</>}
    {status !== 'loading' && status !== 'syncing' && <button className="op-btn" onClick={() => sync()}>{translate('Réessayer')}</button>}</div>;

  const active = views.find(v => v.machine.press_id === session.active) || views[0];
  const multi = views.length > 1;
  function saveHours(entries) {
    const latest = readSession() || session, stamp = new Date().toISOString();
    commit({ ...latest, machines: latest.machines.map(m => {
      const mine = entries.filter(e => e.press_id === m.press_id).map(e => ({ ...e.hour, saved_at: stamp }));
      return mine.length ? { ...m, pending: mergeHourly(m.pending || [], mine) } : m;
    }) });
    setOpen(null);
    sync();
  }
  function choose(pressId) {
    setMode('press');
    const latest = readSession() || session;
    if (latest.active !== pressId) commit({ ...latest, active: pressId });
  }
  const openView = open && views.find(v => v.machine.press_id === open.press_id);
  const statusText = {
    loading: 'Chargement des données…', syncing: 'Enregistrement…', ready: 'À jour', saved: 'Heure enregistrée',
    pending: '{0} heure(s) en attente d’envoi', offline: 'Hors connexion : {0} heure(s) gardée(s) sur cet appareil', error: message,
  }[status];

  return <>
    <section className="op-card op-shift-head">
      <button className="op-icon" aria-label={translate('Changer de machine')} onClick={onLeave}><ArrowLeft /></button>
      <div><span className="op-eyebrow">{translate(DEPARTMENT_CONFIG[department]?.name || '')} · {translate(session.shift)} · <bdi dir="ltr">{session.date}</bdi></span>
        {multi && mode === 'team'
          ? <><h2>{translate('{0} presses', [views.length])}</h2><p>{views.map(v => v.press?.name).join(' · ')}</p></>
          : <><h2>{active.press?.name || '—'}</h2><p>{active.article ? `${active.article.code} · ${active.article.name}` : '—'}</p></>}</div>
    </section>
    {multi && <nav className="op-tabs" aria-label={translate('Presses du poste')}>
      <button type="button" aria-pressed={mode === 'team'} onClick={() => setMode('team')}><Users size={16} />{translate('Vue équipe')}</button>
      {views.map(v => <button key={v.machine.press_id} type="button" aria-pressed={mode === 'press' && v === active} onClick={() => choose(v.machine.press_id)}>
        {v.press?.name}<small>{v.log.length}/{v.slots.length}</small>{v.pendingSlots.size > 0 && <i className="op-tab-dot" aria-label={translate('En attente d’envoi')} />}
      </button>)}
    </nav>}
    <p className={'op-status ' + status} role="status">
      {status === 'offline' ? <CloudOff size={16} /> : status === 'syncing' ? <RefreshCw size={16} className="op-spin" /> : status === 'error' ? null : <Check size={16} />}
      <span className="op-status-text">{translate(statusText, [pendingCount(session)])}</span>
      {['error', 'offline', 'pending'].includes(status) && <button className="op-link" onClick={() => sync()}>{translate('Réessayer')}</button>}
    </p>
    {multi && mode === 'team'
      ? <TeamHour key={views.map(v => v.machine.press_id).join()} views={views} onSave={saveHours} onDetail={(press_id, slot, draft) => setOpen({ press_id, slot, draft })} />
      : <MachineDetail v={active} onOpen={slot => setOpen({ press_id: active.machine.press_id, slot })} />}
    {openView && <HourSheet key={open.press_id + open.slot} slot={openView.slots[open.slot]} hour={open.draft || openView.hours.get(open.slot)} department={department} target={openView.target}
      title={multi ? openView.press?.name : null} onCancel={() => setOpen(null)} onSave={hour => saveHours([{ press_id: open.press_id, hour }])} />}
  </>;
}

export default function OperatorApp() {
  useLanguage();
  const [session, setSession] = useState(readSession);
  const [editing, setEditing] = useState(false);
  const [setupDepartment, setSetupDepartment] = useState(session?.department || 'injection');
  // Colour of the workshop being chosen (setup) or worked on (shift).
  const department = !session || editing ? setupDepartment : session.department;
  function start(next) { writeSession(next); setSession(next); setEditing(false); }
  function leave() {
    if (pendingCount(session) && !window.confirm(translate('Des heures ne sont pas encore envoyées. Elles restent sur cet appareil et seront envoyées quand vous reviendrez sur ce poste. Continuer ?'))) return;
    setEditing(true);
  }
  return <div className="op-app" data-department={department}>
    <header className="op-top">
      <span className="op-brand"><span className="op-logo"><Activity size={20} /></span><span>QOS <b>Production</b></span></span>
      <LanguageBar />
    </header>
    <main className="op-main">
      {configError && <p className="op-error">{translate(configError)}</p>}
      {!session || editing ? <Setup initial={session || undefined} onStart={start} onDepartment={setSetupDepartment} />
        : <Shift key={[session.department, session.date, session.shift, ...session.machines.map(m => m.press_id + m.article_id)].join('|')} session={session} setSession={setSession} onLeave={leave} />}
      <footer className="op-footer"><InstallButton /></footer>
    </main>
  </div>;
}
