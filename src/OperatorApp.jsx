// Saisie opérateur heure par heure : page /operateur (PWA) et APK « QOS Opérateur ».
// Les heures sont gardées sur l'appareil jusqu'à leur enregistrement dans le relevé du poste.
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Activity, ArrowLeft, Check, Clock3, CloudOff, Download, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react';
import { t as translate, LANGUAGES, setLanguage } from './i18n.js';
import useLanguage from './useLanguage.js';
import { loadData, saveRecord, dataScope, configError } from './data.js';
import { DEPARTMENT_CONFIG, DEPARTMENT_IDS, departmentScope } from './departments.js';
import { departmentText } from './DepartmentContext.jsx';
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
const readSession = () => { try { return JSON.parse(localStorage.getItem(storageKey)) || null; } catch { return null; } };
const writeSession = session => {
  try { session ? localStorage.setItem(storageKey, JSON.stringify(session)) : localStorage.removeItem(storageKey); return true; }
  catch { return false; }
};
const isNetworkError = error => !navigator.onLine || /Failed to fetch|fetch failed|NetworkError|Load failed|Hors connexion|injoignable/i.test(error?.message || '');
const findShiftRecord = (data, s) => data.records.find(r => !isSortingOnly(r) && recordKey(r, 'production') === recordKey(s, 'production'));
const identity = s => [s.department, s.date, s.shift, s.press_id, s.article_id].join('|');
// Unsent hours of another shift are parked on this device and restored when the operator comes back to it.
function switchSession(previous, form) {
  const parked = { ...(previous?.parked || {}) };
  if (previous?.pending?.length) parked[identity(previous)] = { record_id: previous.record_id, pending: previous.pending };
  const restored = parked[identity(form)];
  delete parked[identity(form)];
  return { ...form, record_id: restored?.record_id, pending: restored?.pending || [], parked };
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
    {LANGUAGES.map(l => <button key={l.code} type="button" lang={l.code} aria-pressed={language === l.code} onClick={() => setLanguage(l.code)}>{l.short}</button>)}
  </div>;
}

function InstallButton() {
  const pwa = useSyncExternalStore(subscribe, getSnapshot);
  if (pwa.installed || !pwa.installPrompt || /QOSAndroid\//.test(navigator.userAgent)) return null;
  return <button type="button" className="op-btn ghost" onClick={() => install().catch(() => {})}><Download size={16} />{translate('Installer l’application')}</button>;
}

function Setup({ initial, onStart }) {
  const now = currentShift();
  const [form, setForm] = useState(() => {
    const { record_id, pending, parked, ...previous } = initial || {};
    return { department: 'injection', press_id: '', article_id: '', operator_count: '', planned_qty: '', ...previous, date: now.date, shift: now.shift };
  });
  const [data, setData] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  useEffect(() => {
    let live = true; setData(null); setError('');
    loadData(form.department).then(d => live && setData(d)).catch(e => live && setError(e.message));
    return () => { live = false; };
  }, [form.department]);
  const presses = data?.presses.filter(p => p.active) || [];
  const articles = data?.articles.filter(a => a.active) || [];
  async function submit(e) {
    e.preventDefault();
    if (!form.press_id || !form.article_id) return setError('Choisissez une presse et un article.');
    if (!(Number.isInteger(Number(form.operator_count)) && form.operator_count !== '' && Number(form.operator_count) >= 0)) return setError('Renseignez le nombre d’opérateurs.');
    setBusy(true); setError('');
    try {
      const existing = findShiftRecord(data, form);
      if (existing && !canUseHourly(existing)) throw new Error('Ce poste est déjà rempli dans la saisie complète. Demandez au responsable de le modifier depuis l’historique.');
      const next = switchSession(initial, { ...form, operator_count: Number(form.operator_count) });
      next.record_id = existing?.id || next.record_id || crypto.randomUUID();
      onStart(next);
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <form className="op-card op-setup" onSubmit={submit}>
    <h2>{translate('Début de poste')}</h2>
    <p className="op-muted">{translate('Choisissez votre machine. Vous remplirez ensuite chaque heure du poste.')}</p>
    <label className="op-field"><span>{translate('Atelier')}</span>
      <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value, press_id: '', article_id: '' }))}>
        {DEPARTMENT_IDS.filter(id => DEPARTMENT_CONFIG[id].enabled).map(id => <option key={id} value={id}>{translate(DEPARTMENT_CONFIG[id].name)}</option>)}
      </select></label>
    <div className="op-row">
      <label className="op-field"><span>{translate('Date de production')}</span><input type="date" required value={form.date} onChange={e => set('date', e.target.value)} /></label>
      <label className="op-field"><span>{translate('Poste')}</span><select value={form.shift} onChange={e => set('shift', e.target.value)}>{SHIFTS.map(s => <option key={s} value={s}>{translate(s)}</option>)}</select></label>
    </div>
    <label className="op-field"><span>{translate(equipmentLabel(form.department))}</span>
      <select required value={form.press_id} disabled={!data} onChange={e => set('press_id', e.target.value)}>
        <option value="" disabled>{translate(data ? 'Choisir' : 'Chargement des données…')}</option>
        {presses.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select></label>
    <label className="op-field"><span>{translate(articleLabel(form.department))}</span>
      <select required value={form.article_id} disabled={!data} onChange={e => set('article_id', e.target.value)}>
        <option value="" disabled>{translate(data ? 'Choisir' : 'Chargement des données…')}</option>
        {articles.map(a => <option key={a.id} value={a.id}>{a.code} · {a.name}</option>)}
      </select></label>
    <div className="op-row">
      <label className="op-field"><span>{translate('Nombre d’opérateurs (MOD)')}</span><input type="number" inputMode="numeric" min="0" step="1" required value={form.operator_count} onChange={e => set('operator_count', e.target.value)} /></label>
      <label className="op-field"><span>{translate('Quantité planifiée')} <small>{translate('facultatif')}</small></span><input type="number" inputMode="numeric" min="0" step="1" value={form.planned_qty} onChange={e => set('planned_qty', e.target.value)} /></label>
    </div>
    {error && <p className="op-error" role="alert">{translate(error)}</p>}
    <button className="op-btn primary big" disabled={busy || !data}>{translate('Commencer le poste')}</button>
  </form>;
}

function HourSheet({ slot, hour, department, target, onCancel, onSave }) {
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
        <div><span className="op-eyebrow">{translate('Heure')}</span><h2><bdi dir="ltr">{slot.start} – {slot.end}</bdi></h2></div>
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

function Shift({ session, setSession, onLeave }) {
  const [data, setData] = useState(null), [record, setRecord] = useState(null);
  const [status, setStatus] = useState('loading'), [message, setMessage] = useState(''), [open, setOpen] = useState(null);
  const [, tick] = useState(0);
  const syncing = useRef(false);
  const department = session.department;
  const scope = departmentScope(dataScope, department);

  const sync = useCallback(async (current = readSession() || session) => {
    if (syncing.current) return;
    syncing.current = true; setStatus('syncing');
    try {
      const fresh = await loadData(department);
      setData(fresh);
      const existing = findShiftRecord(fresh, current);
      setRecord(existing || null);
      if (fresh.offline) { setStatus(current.pending.length ? 'offline' : 'ready'); return; }
      if (!current.pending.length) { setStatus('ready'); return; }
      if (existing && !canUseHourly(existing)) throw new Error('Ce poste est déjà rempli dans la saisie complète. Demandez au responsable de le modifier depuis l’historique.');
      const base = existing || newShiftRecord({ data: fresh, department, scope, ...current });
      if (!existing) base.id = current.record_id;
      const next = applyHourly({ ...base, operator_count: current.operator_count, planned_qty: current.planned_qty === '' || current.planned_qty == null ? null : Number(current.planned_qty) },
        mergeHourly(base.hourly_log, current.pending));
      const overlap = overlapError(next, fresh.records);
      if (overlap) throw new Error(overlap);
      const saved = await saveRecord(next, department);
      const latest = readSession() || current;
      // Hours typed during the save stay pending.
      const done = new Set(current.pending.map(h => h.slot + '|' + h.saved_at));
      const remaining = latest.pending.filter(h => !done.has(h.slot + '|' + h.saved_at));
      const updated = { ...latest, record_id: next.id, pending: remaining };
      if (identity(latest) !== identity(current)) return;
      writeSession(updated); setSession(updated);
      setRecord(saved || next); setStatus(remaining.length ? 'pending' : 'saved'); setMessage('');
    } catch (error) {
      if (isNetworkError(error)) setStatus('offline');
      else { setStatus('error'); setMessage(error.message); }
    } finally { syncing.current = false; }
  }, [department, scope, session, setSession]);

  useEffect(() => { sync(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const again = () => { if (document.visibilityState === 'visible') sync(); };
    window.addEventListener('online', again); document.addEventListener('visibilitychange', again);
    const timer = setInterval(() => { tick(n => n + 1); if (navigator.onLine && document.visibilityState === 'visible') sync(); }, 60000);
    return () => { window.removeEventListener('online', again); document.removeEventListener('visibilitychange', again); clearInterval(timer); };
  }, [sync]);

  const base = useMemo(() => record || (data ? newShiftRecord({ data, department, scope, ...session }) : null), [record, data, department, scope, session]);
  if (!base) return <div className="op-card op-center">{status === 'error' ? <p className="op-error">{translate(message)}</p> : <><RefreshCw className="op-spin" />{translate('Chargement des données…')}</>}
    {status !== 'loading' && status !== 'syncing' && <button className="op-btn" onClick={() => sync()}>{translate('Réessayer')}</button>}</div>;

  const pendingSlots = new Set(session.pending.map(h => h.slot));
  const log = mergeHourly(base.hourly_log, session.pending);
  const view = applyHourly({ ...base, operator_count: session.operator_count }, log);
  const c = calculate(view);
  const slots = hourSlots(view);
  const now = currentSlot(view);
  const press = data?.presses.find(p => p.id === session.press_id);
  const article = data?.articles.find(a => a.id === session.article_id);
  const target = hourlyTarget(view.cycle_seconds);
  const hours = new Map(log.map(h => [h.slot, h]));

  function saveHour(hour) {
    const entry = { ...hour, saved_at: new Date().toISOString() };
    const latest = readSession() || session;
    const updated = { ...latest, pending: mergeHourly(latest.pending, [entry]) };
    if (!writeSession(updated)) { setStatus('error'); setMessage('Le stockage de cet appareil est plein. Gardez cette page ouverte et réessayez.'); }
    setSession(updated); setOpen(null);
    sync(updated);
  }

  const statusText = {
    loading: 'Chargement des données…', syncing: 'Enregistrement…', ready: 'À jour', saved: 'Heure enregistrée',
    pending: '{0} heure(s) en attente d’envoi', offline: 'Hors connexion : {0} heure(s) gardée(s) sur cet appareil', error: message,
  }[status];

  return <>
    <section className="op-card op-shift-head">
      <button className="op-icon" aria-label={translate('Changer de machine')} onClick={onLeave}><ArrowLeft /></button>
      <div><span className="op-eyebrow">{translate(session.shift)} · <bdi dir="ltr">{session.date}</bdi></span>
        <h2>{press?.name || '—'}</h2><p>{article ? `${article.code} · ${article.name}` : '—'}</p></div>
    </section>
    <section className="op-kpis" aria-label={translate('Totaux du poste')}>
      <div><span>{translate('Conformes')}</span><strong>{num(view.good_qty)}</strong></div>
      <div><span>{translate('Rebuts')}</span><strong>{num(view.startup_rejects + view.production_rejects)}</strong></div>
      <div><span>{translate('Arrêts')}</span><strong>{num(c.required - c.runtime)}<small> {translate('min')}</small></strong></div>
      <div><span>{translate('Atteinte objectif')}</span><strong>{percent(target && log.length ? view.good_qty / (target * log.length) : null)}</strong></div>
    </section>
    <p className={'op-status ' + status} role="status">
      {status === 'offline' ? <CloudOff size={16} /> : status === 'syncing' ? <RefreshCw size={16} className="op-spin" /> : status === 'error' ? null : <Check size={16} />}
      {translate(statusText, [session.pending.length])}
      {['error', 'offline', 'pending'].includes(status) && <button className="op-link" onClick={() => sync()}>{translate('Réessayer')}</button>}
    </p>
    <ol className="op-hours">
      {slots.map(slot => {
        const hour = hours.get(slot.slot);
        const future = now != null && slot.slot > now;
        const state = pendingSlots.has(slot.slot) ? 'pending' : hour ? 'done' : future ? 'future' : 'todo';
        const ratio = hour && target ? hour.good_qty / target : null;
        return <li key={slot.slot} className={'op-hour ' + state + (slot.slot === now ? ' now' : '')}>
          <button type="button" disabled={future} onClick={() => setOpen(slot.slot)}>
            <span className="op-hour-time"><Clock3 size={15} /><bdi dir="ltr">{slot.start} – {slot.end}</bdi>{slot.slot === now && <em>{translate('En cours')}</em>}</span>
            {hour ? <span className="op-hour-values">
              <strong>{num(hour.good_qty)}<small> {translate('pcs')}</small></strong>
              {ratio != null && <span className={'op-ratio ' + (ratio >= .85 ? 'good' : ratio >= .6 ? 'mid' : 'low')}>{percent(ratio)}</span>}
              {(hour.startup_rejects + hour.production_rejects) > 0 && <span>{translate('Rebuts')} {num(hour.startup_rejects + hour.production_rejects)}</span>}
              {hourStopMinutes(hour) > 0 && <span>{translate('Arrêts')} {num(hourStopMinutes(hour))} {translate('min')}</span>}
            </span> : <span className="op-hour-empty">{translate(future ? 'À venir' : 'À remplir')}</span>}
            <span className="op-hour-state" aria-hidden="true">{state === 'done' ? <Check size={18} /> : state === 'pending' ? <CloudOff size={18} /> : state === 'todo' ? <Plus size={18} /> : null}</span>
          </button>
        </li>;
      })}
    </ol>
    {open != null && <HourSheet slot={slots[open]} hour={hours.get(open)} department={department} target={target} onCancel={() => setOpen(null)} onSave={saveHour} />}
  </>;
}

export default function OperatorApp() {
  useLanguage();
  const [session, setSession] = useState(readSession);
  const [editing, setEditing] = useState(false);
  function start(next) { writeSession(next); setSession(next); setEditing(false); }
  function leave() {
    if (session?.pending?.length && !window.confirm(translate('Des heures ne sont pas encore envoyées. Elles restent sur cet appareil et seront envoyées quand vous reviendrez sur ce poste. Continuer ?'))) return;
    setEditing(true);
  }
  return <div className="op-app">
    <header className="op-top">
      <span className="op-brand"><Activity size={20} />{translate('QOS Opérateur')}</span>
      <LanguageBar />
    </header>
    <main className="op-main">
      {configError && <p className="op-error">{translate(configError)}</p>}
      {!session || editing ? <Setup initial={session || undefined} onStart={start} /> : <Shift key={session.record_id} session={session} setSession={setSession} onLeave={leave} />}
      <footer className="op-footer"><InstallButton /><a href="/">{translate('Ouvrir le tableau de bord')}</a></footer>
    </main>
  </div>;
}
