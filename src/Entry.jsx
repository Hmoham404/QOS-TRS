import { extraLossDefaults, unplannedTypesFor, unplannedMinutes } from "./losses.js";
import { t as translate } from "./i18n.js";
import { isSortingOnly, sortingRecord, SORTING_FIELDS, sortedQty, normalizeSortingLabor } from './sorting.js';
import React, { useEffect, useState } from "react";
import { Factory, Clock3, Boxes, Users, LockKeyhole, Save, Check, AlertTriangle, Info, ClipboardPenLine } from "lucide-react";
import { SHIFTS, calculate, percent, formatNumber as num, today, numericFields, validateRecord, recordKey } from "./domain";
import { saveRecord, dataScope } from "./data";
import { draftKey, readDraft, writeDraft, removeDraft } from "./drafts";
import { departmentScope, departmentConfig } from "./departments.js";
import { useDepartmentText } from "./DepartmentContext.jsx";
import StopJournal from "./StopJournal";
import { defaultStart } from "./analytics";
import { overlapError } from "./daily";
import { SHIFT_BREAK_FIELDS, hasShiftBreakdown, shiftOpeningMinutes, readShiftTime, rememberShiftTime } from './shift-time.js';
import './shift-time.css';
import SortingLabor from './SortingLabor.jsx';
const defaultRecord = data => ({
  department: data.department || "injection",
  id: crypto.randomUUID(),
  date: today(),
  shift: "Matin",
  press_id: data.presses.find(p => p.active)?.id || "",
  article_id: data.articles.find(a => a.active)?.id || "",
  ...extraLossDefaults(),
  ...readShiftTime(departmentScope(dataScope, data.department)),
  breakdown_min: 0,
  startup_min: 0,
  changeover_min: 0,
  good_qty: 0,
  planned_qty: "",
  startup_rejects: 0,
  production_rejects: 0,
  labor_hours: data.department && data.department !== "injection" ? 0 : 8,
  operator_count: "",
  labor_duration_hours: readShiftTime(departmentScope(dataScope, data.department)).shift_duration_min / 60,
  work_order: "",
  sorting_hours: "",
  sorting_labor: [{operators: '', hours: ''}],
  sorting_operators: "",
  sorting_good_qty: "",
  sorting_rejects: 0,
  blocked_qty: "",
  notes: "",
  source: "web",
  source_row: null,
  shift_start: "06:00",
  timeline_complete: false,
  stop_events: []
});
function Field({
  label,
  name,
  value,
  onChange,
  unit,
  integer = false,
  disabled = false,
  required = true
}) {
  return <label className="field"><span>{translate(label)}</span><div className="input-unit"><input name={name} aria-label={translate(label)} type="number" min="0" step={integer ? "1" : "any"} required={required} disabled={disabled} value={value} onChange={e => onChange(name, e.target.value === "" ? "" : Number(e.target.value))} /><span>{unit}</span></div></label>;
}
function Auto({
  label,
  value,
  unit
}) {
  return <div className="auto-field"><span>{translate(label)}<LockKeyhole size={12} /></span><strong>{value}<small>{unit}</small></strong></div>;
}
export default function Entry({
  data,
  editing,
  defaults = {},
  storageKey,
  canWrite,
  onSaved
}) {
  const translate = useDepartmentText();
  const UNPLANNED_TYPES = unplannedTypesFor(data.department);
  const key = storageKey || draftKey(departmentScope(dataScope, data.department), editing, defaults);
  const [restored] = useState(() => readDraft(key));
  const [r, setR] = useState(() => normalizeSortingLabor(restored?.record ? {...extraLossDefaults(), ...restored.record} : (editing ? {
    ...extraLossDefaults(),
    timeline_complete: false,
    stop_events: [],
    ...editing,
    planned_qty: editing.planned_qty ?? "",
    shift_start: editing.shift_start || defaultStart(editing.shift)
  } : {
    ...defaultRecord(data),
    ...defaults,
    shift_start: defaults.shift_start || defaultStart(defaults.shift || "Matin")
  })));
  const [busy, setBusy] = useState(false),
    [errors, setErrors] = useState([]),
    [dirty, setDirty] = useState(Boolean(restored)),
    [draftError, setDraftError] = useState("");
  const [draftSaved, setDraftSaved] = useState(Boolean(restored));
  function update(next) {
    setR(next);
    setDirty(true);
    try {
      writeDraft(key, next, editing);
      setDraftSaved(true);
      setDraftError("");
    } catch {
      setDraftSaved(false);
      setDraftError(translate("Le stockage de cet appareil est indisponible ou plein. Gardez cette page ouverte et enregistrez votre saisie."));
    }
  }
  const article = data.articles.find(a => a.id === r.article_id);
  const sameArticle = editing?.article_id === r.article_id;
  const cycle = sameArticle ? editing.cycle_seconds : article ? article.mold_cycle_seconds / article.cavities : 0;
  const standard = sameArticle ? editing.standard_seconds : article?.standard_seconds || 0;
  const parameters = sameArticle ? editing : article;
  const config = departmentConfig(data.department);
  const sortingOnly = r.entry_mode === 'sorting' || (r.entry_mode == null && isSortingOnly(r));
  const {entry_mode, ...entryValues} = r;
  const productionRecord = {
    ...entryValues,
    department: data.department || "injection",
    standard_operators: parameters?.standard_operators ?? null,
    trs_target: parameters?.trs_target ?? (data.department !== 'injection' ? config.trs : null),
    dle_target: parameters?.dle_target ?? (data.department !== 'injection' ? config.dle : null),
    operator_count: r.operator_count === "" ? null : r.operator_count ?? null,
    labor_duration_hours: r.operator_count == null || r.operator_count === "" ? null : r.labor_duration_hours,
    work_order: (r.work_order || "").trim(),
    sorting_hours: r.sorting_hours === "" ? null : r.sorting_hours ?? null,
    sorting_labor: sortingOnly ? r.sorting_labor : (editing?.sorting_labor ? null : undefined),
    // Sorting quantities belong to sorting records only.
    blocked_qty: sortingOnly || r.blocked_qty === "" ? null : r.blocked_qty ?? null,
    ...Object.fromEntries(SORTING_FIELDS.map(key => [key, sortingOnly && r[key] !== "" ? r[key] ?? null : null])),
    labor_hours: r.operator_count != null && r.operator_count !== "" ? Number(r.operator_count) * Number(r.labor_duration_hours) : r.labor_hours,
    planned_qty: r.planned_qty === "" ? null : r.planned_qty,
    ...(data.department === 'screen-printing' && !sortingOnly ? {machine_count: r.machine_count === '' ? null : r.machine_count ?? null} : {}),
    cycle_seconds: cycle,
    standard_seconds: standard
  };
  const record = sortingOnly ? sortingRecord(productionRecord) : productionRecord;
  const c = calculate(record);
  const duplicate = data.records.some(x => x.id !== r.id && recordKey(x) === recordKey(record, sortingOnly ? 'sorting' : 'production'));
  useEffect(() => {
    const fn = e => {
      if (dirty && !draftSaved) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", fn);
    return () => window.removeEventListener("beforeunload", fn);
  }, [dirty, draftSaved]);
  useEffect(() => {
    const guard = e => {
      if (dirty && !draftSaved) {
        e.preventDefault();
        setDraftError(translate("Enregistrez le relevé avant la mise à jour : le brouillon n’a pas pu être conservé."));
      }
    };
    window.addEventListener("qos-before-update", guard);
    return () => window.removeEventListener("qos-before-update", guard);
  }, [dirty, draftSaved]);
  const change = (name, value) => update({
    ...r,
    [name]: value,
    ...(name === "shift" && !r.timeline_complete ? {
      shift_start: defaultStart(value)
    } : {})
  });
  function changeShiftTime(name, value) {
    const next = {...r, [name]: value};
    if (hasShiftBreakdown(next)) next.opening_min = shiftOpeningMinutes(next);
    if (name === "shift_duration_min" && r.labor_duration_hours === r.shift_duration_min / 60) next.labor_duration_hours = Number(value) / 60;
    update(next);
  }
  function updateJournal(next) {
    // The journal only supplies additional stops within the net opening time.
    update(next);
  }
  function changeActivity(mode) {
    const next = {...r, entry_mode: mode};
    if (mode === 'production') {
      if (isSortingOnly(r)) {
        next.planned_min = 0;
        next.operator_count = '';
        next.labor_duration_hours = (r.shift_duration_min ?? 480) / 60;
      }
    }
    update(next);
  }
  async function submit(e) {
    e.preventDefault();
    const eList = validateRecord(record);
    if (sortingOnly && !(record.sorting_hours > 0)) eList.push('Renseignez les heures de tri, supérieures à zéro.');
    if (sortingOnly && !(record.sorting_operators > 0)) eList.push('Renseignez le nombre MOD du tri, au moins 1.');
    if (sortingOnly && (record.sorting_good_qty == null || record.sorting_rejects == null)) eList.push('Renseignez la quantité bonne après tri et la quantité rebut.');
    const conflict = overlapError(record, data.records);
    if (conflict) eList.push(conflict);
    if (duplicate) eList.push(translate("Ce relevé existe déjà. Ouvrez-le dans l’historique pour le modifier."));
    if (eList.length) {
      setErrors(eList);
      return;
    }
    setBusy(true);
    setErrors([]);
    try {
      await saveRecord(record, data.department);
      if (!editing && !sortingOnly) {
        try { rememberShiftTime(departmentScope(dataScope, data.department), record); } catch { /* The record is already saved. */ }
      }
      try {
        removeDraft(key);
      } catch {}
      setDirty(false);
      await onSaved();
    } catch (err) {
      setErrors([err.message]);
    } finally {
      setBusy(false);
    }
  }
  return <form className="entry-layout" onSubmit={submit}><div className="entry-main">{r.hourly_log?.length > 0 && <p className="field-help" role="note"><Clock3 size={14} /><strong>{translate("Saisie horaire")}</strong> · {translate("Ce relevé est rempli heure par heure par les opérateurs ({0} h saisies). Les quantités, rebuts et arrêts sont la somme des heures : les modifier ici les remplacera jusqu’à la prochaine heure envoyée.", [r.hourly_log.length])}</p>}<section className="panel"><div className="panel-heading"><div><span className="eyebrow">{translate("01 / CONTEXTE")}</span><h2>{editing ? translate("Relevé du ") + editing.date : translate("Un nouveau relevé")}</h2></div><span className="badge neutral"><ClipboardPenLine size={13} />{editing ? translate("Modification") : translate("Saisie manuelle")}</span></div><div className="form-body"><div className="form-grid context-grid"><label className="field wide"><span>{translate('Activité')}</span><select aria-label={translate('Activité du relevé')} value={sortingOnly ? 'sorting' : 'production'} disabled={!canWrite} onChange={e => changeActivity(e.target.value)}><option value="production">{translate('Production')}</option><option value="sorting">{translate('Tri uniquement')}</option></select></label><label className="field"><span>{translate(sortingOnly ? "Date du tri" : "Date de production")}</span><input type="date" required value={r.date} disabled={!canWrite} onChange={e => change("date", e.target.value)} /></label><label className="field"><span>{translate("Poste")}</span><select value={r.shift} disabled={!canWrite} onChange={e => change("shift", e.target.value)}>{SHIFTS.map(s => <option key={s} value={s}>{translate(s)}</option>)}</select></label><label className="field"><span>{translate("Presse")}</span><select required value={r.press_id} disabled={!canWrite} onChange={e => change("press_id", e.target.value)}><option value="" disabled>{translate("Choisir une presse")}</option>{data.presses.filter(p => p.active || p.id === r.press_id).map(p => <option key={p.id} value={p.id}>{p.name}{!p.active ? translate(" · archivée") : ""}</option>)}</select></label><label className="field wide"><span>{translate("Code moule / article")}</span><select required value={r.article_id} disabled={!canWrite} onChange={e => change("article_id", e.target.value)}><option value="" disabled>{translate("Choisir un article")}</option>{data.articles.filter(a => a.active || a.id === r.article_id).map(a => <option key={a.id} value={a.id}>{a.code} · {a.name}{!a.active ? translate(" · archivé") : ""}</option>)}</select></label><Auto label={translate("Désignation article")} value={article?.name || "—"} /></div>{!sortingOnly && <p className="field-help"><Info size={14} />{translate("Date du début du poste : une nuit qui finit le lendemain reste rattachée à cette date. Vérifiez l’heure de début du journal.")}</p>}{!sortingOnly && <div className="article-detail"><Factory size={16} />{article ? (data.department === "injection" ? translate("{0} empreintes · {1} s / cycle moule", [article.cavities, num(article.mold_cycle_seconds, 2)]) : translate("Temps de cycle (s / pièce)") + " : " + num(cycle, 3)) : translate("Ajoutez d’abord un article dans Presses & moules.")}<span>{translate("Cycle retenu : ")}{num(cycle, 3)}{translate(" s / pièce")}</span></div>}{sortingOnly && <p className="field-help"><Info size={14}/>{translate('Le tri est enregistré dans cet atelier, sans production ni calcul OEE/DLE. Les heures de tri restent visibles.')}</p>}{duplicate && <p className="error" role="alert">{translate("Un relevé existe déjà pour cette combinaison date, poste, équipement, article et activité.")}</p>}</div></section>
 {!sortingOnly && <><section className="panel"><div className="panel-heading"><div><span className="eyebrow">{translate("02 / TEMPS DE PRODUCTION")}</span><h2>{translate("Le temps de votre poste")}</h2></div><Clock3 size={21} className="muted" /></div><div className="form-body"><div className="shift-time-overview" aria-live="polite"><div><span className="eyebrow">{translate("TEMPS D’OUVERTURE DU POSTE")}</span>{hasShiftBreakdown(r) && <p>{translate("Durée du poste")} × 60 − {translate("Pause")} − {translate("Réunion 5 min")} − {translate("5S")}</p>}<p>{translate("Temps requis")} = {translate("Temps d’ouverture")} − {translate("Arrêts planifiés")}</p></div><Auto label={translate("Temps d’ouverture")} value={num(r.opening_min, 1)} unit={translate("min")} /></div>
 {data.department === 'screen-printing' && <div className="form-grid"><label className="field"><span>Nombre de machines affectées</span><input aria-label="Nombre de machines affectées" type="number" min="1" max="4" step="1" required disabled={!canWrite} value={r.machine_count ?? ''} onChange={e => change('machine_count', e.target.value === '' ? '' : Number(e.target.value))}/></label><p className="field-help">Capacité = temps requis × nombre de machines. Cycle par pièce d’une seule machine. Les durées et arrêts saisis sont communs ou moyens par machine ; une machine affectée en panne reste comptée. Pour des durées différentes, répartissez les relevés par équipement. Le DLE conserve les heures MOD réelles.{editing && r.machine_count == null ? ' Ancien relevé : calcul historique conservé jusqu’à la saisie du nombre de machines.' : ''}</p></div>}
 <div className="form-grid shift-time-fields">{hasShiftBreakdown(r) ? <><Field label={translate("Durée du poste")} name="shift_hours" value={r.shift_duration_min === "" ? "" : Number((r.shift_duration_min / 60).toFixed(6))} onChange={(_, value) => changeShiftTime("shift_duration_min", value === "" ? "" : Math.round(value * 60 * 1000000) / 1000000)} unit={translate("h")} disabled={!canWrite} /><Field label={translate("Pause")} name="pause_min" value={r.pause_min} onChange={changeShiftTime} unit={translate("min")} disabled={!canWrite} /><Field label={translate("Réunion 5 min")} name="meeting_min" value={r.meeting_min} onChange={changeShiftTime} unit={translate("min")} disabled={!canWrite} /><Field label={translate("5S")} name="five_s_min" value={r.five_s_min} onChange={changeShiftTime} unit={translate("min")} disabled={!canWrite} /></> : <Auto label={translate("Temps d’ouverture historique")} value={num(r.opening_min, 1)} unit={translate("min")} />}<Field label={translate("Arrêts planifiés")} name="planned_min" value={r.planned_min} onChange={change} unit={translate("min")} disabled={!canWrite || r.timeline_complete} /><Auto label={translate("Temps requis")} value={num(c.required, 1)} unit={translate("min")} /></div>
 <p className="field-help">{translate("Les arrêts planifiés sont saisis séparément et se déduisent du temps d’ouverture net.")}</p>
 {!hasShiftBreakdown(r) && <><p className="field-help">{translate("Ce relevé conserve ses durées historiques, sans répartition inventée.")}</p><button className="btn" type="button" disabled={!canWrite} onClick={() => update({...r, shift_duration_min: r.opening_min, pause_min: 0, meeting_min: 0, five_s_min: 0})}>{translate("Détailler pause, réunion et 5S")}</button></>}
 {r.timeline_complete && <p className="field-help">{translate("Le journal renseigne uniquement les arrêts supplémentaires pendant le temps d’ouverture net. La pause, la réunion et le 5S sont déjà déduits.")}</p>}
 <p className="field-help">{translate(editing ? "Ces durées appartiennent uniquement à ce relevé." : "Après enregistrement, ces durées seront proposées aux nouvelles saisies de cet atelier sur cet appareil. Les anciens relevés restent inchangés.")}</p><div className="loss-heading"><div><span className="eyebrow">{translate("PERTES DE DISPONIBILITÉ")}</span><h3>{translate("Où part le temps ?")}</h3></div><span className="loss-subtotal">{num(unplannedMinutes(r), 1)} <small>{translate("min de pertes")}</small></span></div><p className="loss-help">{translate("Renseignez chaque durée une seule fois. Le journal détaillé remplit ces champs automatiquement.")}</p><div className="loss-grid">{UNPLANNED_TYPES.map(([key, type]) => <div className="loss-field" key={key} style={{"--loss-color":type.color}}><Field label={type.label} name={type.field} value={r[type.field] ?? 0} onChange={change} unit={translate("min")} disabled={!canWrite || r.timeline_complete} /></div>)}</div><div className="time-balance" aria-hidden="true">{[["planned", r.planned_min],["loss",unplannedMinutes(r)],["run",c.runtime]].map(([key,value]) => <span key={key} className={key} style={{width: `${r.opening_min > 0 ? Math.max(0, Math.min(100, value / r.opening_min * 100)) : 0}%`}} />)}</div><div className="machine-time"><span><Clock3 size={17} />{translate("Temps machine calculé")}</span><strong>{num(c.runtime, 1)} <small>{translate("min")}</small></strong></div></div></section>
 <StopJournal record={{...r, department: data.department}} onChange={updateJournal} disabled={!canWrite} />
 <section className="panel"><div className="panel-heading"><div><span className="eyebrow">{translate("03 / QUANTITÉS & MAIN-D’ŒUVRE")}</span><h2>{translate("La production réalisée")}</h2></div><Boxes size={21} className="muted" /></div><div className="form-body"><div className="form-grid"><Field label={translate("Quantité planifiée")} name="planned_qty" value={r.planned_qty ?? ""} onChange={change} unit={translate("pcs")} integer required={false} disabled={!canWrite} /><Field label={translate("Quantité conforme")} name="good_qty" value={r.good_qty} onChange={change} unit={translate("pcs")} integer disabled={!canWrite} /><Field label={translate("Rebuts démarrage / réglage")} name="startup_rejects" value={r.startup_rejects} onChange={change} unit={translate("pcs")} integer disabled={!canWrite} /><Field label={translate("Rebuts production")} name="production_rejects" value={r.production_rejects} onChange={change} unit={translate("pcs")} integer disabled={!canWrite} /><Auto label={translate("Quantité totale")} value={num(c.total)} unit={translate("pcs")} /><Auto label={translate("Temps standard")} value={num(standard, 3)} unit={translate("s / pièce")} /><Field label={translate("Nombre d’opérateurs (MOD)")} name="operator_count" value={r.operator_count ?? ""} onChange={change} unit={translate("personnes")} integer required={!editing || r.operator_count != null} disabled={!canWrite} />{r.operator_count != null && <Field label={translate("Durée de travail par opérateur")} name="labor_duration_hours" value={r.labor_duration_hours ?? ""} onChange={change} unit={translate("h")} disabled={!canWrite} />}{r.operator_count != null ? <Auto label={translate("Heures dépensées")} value={num(c.labor, 2)} unit={translate("h MOD")} /> : <Field label={translate("Heures dépensées")} name="labor_hours" value={r.labor_hours} onChange={change} unit={translate("h")} disabled={!canWrite} />}<label className="field"><span>{translate("Numéro OF")} <small>{translate("facultatif")}</small></span><input aria-label={translate("Numéro OF")} name="work_order" value={r.work_order ?? ""} maxLength={100} disabled={!canWrite} onChange={e => change("work_order", e.target.value)} /></label><Field label={translate("Quantité bloquée")} name="blocked_qty" value={r.blocked_qty ?? ""} onChange={change} unit={translate("pcs")} integer required={false} disabled={!canWrite} /></div><p className="field-help"><Info size={14} />{translate("DLE = conformes × standard de main-d’œuvre ÷ (durée de travail × effectif MOD × 3 600). Le standard est un temps de main-d’œuvre par pièce.")}</p><label className="field"><span>{translate("Commentaire du poste ")}<small>{translate("facultatif")}</small></span><textarea value={r.notes} maxLength={4000} disabled={!canWrite} onChange={e => change("notes", e.target.value)} placeholder={translate("Incident, réglage particulier, point à partager en réunion…")} rows={3} /></label></div></section></>}
 {sortingOnly && <section className="panel"><div className="panel-heading"><div><span className="eyebrow">{translate('Tri uniquement')}</span><h2>{translate('Heures de tri')}</h2></div><Clock3 size={21} className="muted"/></div><div className="form-body"><SortingLabor value={r} onChange={update} disabled={!canWrite || busy}/><div className="form-grid"><Field label={translate('Quantité bonne après tri')} name="sorting_good_qty" value={r.sorting_good_qty ?? ''} onChange={change} unit={translate('pcs')} integer disabled={!canWrite}/><Field label={translate('Quantité rebut')} name="sorting_rejects" value={r.sorting_rejects ?? ''} onChange={change} unit={translate('pcs')} integer disabled={!canWrite}/><label className="field"><span>{translate('Numéro OF')} <small>{translate('facultatif')}</small></span><input aria-label={translate('Numéro OF')} value={r.work_order ?? ''} maxLength={100} disabled={!canWrite} onChange={e => change('work_order',e.target.value)}/></label></div><label className="field"><span>{translate('Commentaire du poste')}</span><textarea aria-label={translate('Commentaire du poste')} value={r.notes} maxLength={4000} rows={3} disabled={!canWrite} onChange={e => change('notes',e.target.value)}/></label></div></section>}</div>

 <aside className="entry-summary">
  <section className="panel">
   <div className="summary-top">
    <span className="eyebrow">{translate('CALCUL EN DIRECT')}</span>
    <h2>{translate(sortingOnly ? 'Tri uniquement' : 'Votre poste en un regard')}</h2>
    <span className="summary-trs">{sortingOnly ? num(record.sorting_hours, 2) : percent(c.trs)}{sortingOnly && <small> {translate('h')}</small>}</span>
    <p>{translate(sortingOnly ? 'Heures de tri' : 'Taux de rendement synthétique')}</p>
   </div>
   {sortingOnly && <div className="summary-ratios">
    <div><span>{translate('Nombre MOD')}</span><strong>{record.sorting_operators == null ? '—' : num(record.sorting_operators)}</strong></div>
    <div><span>{translate('Quantité triée')}</span><strong>{sortedQty(record) == null ? '—' : num(sortedQty(record))}{translate(' pcs')}</strong></div>
    <div><span>{translate('Bonnes après tri')}</span><strong>{record.sorting_good_qty == null ? '—' : num(record.sorting_good_qty)}{translate(' pcs')}</strong></div>
    <div><span>{translate('Taux de rebut')}</span><strong>{percent(sortedQty(record) > 0 ? record.sorting_rejects / sortedQty(record) : null)}</strong></div>
   </div>}
   {!sortingOnly && <div className="summary-ratios">
    {[[translate('Disponibilité'), c.availability], [translate('Performance'), c.performance], [translate('Qualité'), c.quality], [translate('DLE'), c.dle]].map(([label, value]) => <div key={label}><span>{label}</span><strong>{percent(value)}</strong></div>)}
    <div><span>{translate('Quantité planifiée')}</span><strong>{num(record.planned_qty)}{translate(' pcs')}</strong></div>
    <div><span>{translate('Réalisation du plan')}</span><strong>{percent(record.planned_qty > 0 ? r.good_qty / record.planned_qty : null)}</strong></div>
    <div><span>{translate('Quantité bloquée')}</span><strong>{record.blocked_qty == null ? '—' : num(record.blocked_qty)}{translate(' pcs')}</strong></div>
    <div><span>{translate('Recette')}</span><strong>{num(c.earned, 2)}{translate(' h')}</strong></div>
   </div>}
   {!sortingOnly && data.department !== 'injection' && <div className="summary-ratios">
    <div><span>{translate('Effectif standard')}</span><strong>{num(record.standard_operators, 1)}</strong></div>
    <div><span>{translate('Objectif OEE')}</span><strong>{percent(record.trs_target)}</strong></div>
    <div><span>{translate('Objectif DLE')}</span><strong>{percent(record.dle_target)}</strong></div>
   </div>}
   <div className="summary-help"><Info size={17}/><p>{translate(sortingOnly ? 'Le tri est enregistré dans cet atelier, sans production ni calcul OEE/DLE. Les heures de tri restent visibles.' : 'Les champs gris se calculent automatiquement à chaque modification.')}</p></div>
   {c.performance > 1 && <div className="entry-warning"><AlertTriangle size={18}/><p>{translate('Performance supérieure à 100 %. Vérifiez la quantité et le cycle théorique.')}</p></div>}
   {!sortingOnly && c.required === 0 && <div className="entry-warning"><Info size={18}/><p>{translate('Poste sans temps requis : l’OEE est non calculable.')}</p></div>}
   <div className="save-area">
    {draftError && <p className="error" role="alert">{translate(draftError)}</p>}
    {dirty && draftSaved && <p className="draft-status">{translate('Brouillon conservé sur cet appareil. Il reste à enregistrer le relevé.')}</p>}
    {errors.length > 0 && <div className="error" role="alert">{errors.map((error, index) => <p key={index}>{translate(error)}</p>)}</div>}
    <button className="btn primary save-button" type="submit" disabled={busy || !canWrite}><Save size={18}/>{busy ? translate('Enregistrement…') : editing ? translate('Enregistrer les modifications') : translate('Enregistrer le relevé')}</button>
    <small>{canWrite ? dirty ? translate('Modifications non enregistrées') : translate('Prêt pour votre saisie') : translate('Accès en consultation uniquement')}</small>
   </div>
  </section>
  <div className="input-legend"><span><i/>{translate('Saisie manuelle')}</span><span><i className="gray"/>{translate('Calcul automatique')}</span></div>
 </aside></form>;
}
