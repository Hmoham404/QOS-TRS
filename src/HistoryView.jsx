// Historique des relevés : recherche, export, modification et suppression (avec délai d'annulation).
import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ChevronRight, Clock3, Download, Factory, Trash2, Undo2, ChartNoAxesCombined, ChartLine } from 'lucide-react';
import { Empty, Badge } from './ui.jsx';
import ExcelExport from './ExcelExport.jsx';
import { useDepartmentText } from './DepartmentContext.jsx';
import { isSortingOnly, sortingHoursTotal } from './sorting.js';
import { deleteRecord } from './data';
import { SHIFTS, calculate, percent, formatNumber as num, dateLabel } from './domain';

const PAGE_SIZE = 15;
const UNDO_SECONDS = 8;
const HourlyEvolution = lazy(() => import('./HourlyEvolution.jsx'));
import './hourly-evolution.css';

export default function HistoryView({ rows, data, onEdit, canWrite, target, onExport, refresh }) {
  const translate = useDepartmentText();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pending, setPending] = useState(null); // {record, left}
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(null);
  const [evolution, setEvolution] = useState(null);
  const timer = useRef(null), pendingRef = useRef(null), refreshRef = useRef(refresh);
  const department = data.department || 'injection';
  pendingRef.current = pending;
  refreshRef.current = refresh;
  useEffect(() => setPage(1), [rows.length, search]);

  // The record is removed from the base only when the countdown ends.
  useEffect(() => {
    if (!pending) return;
    if (pending.left <= 0) {
      pendingRef.current = null;
      deleteRecord(pending.record, department)
        .then(() => refreshRef.current?.())
        .catch(err => setError(err.message))
        .finally(() => setPending(null));
      return;
    }
    timer.current = setTimeout(() => setPending(p => p && { ...p, left: p.left - 1 }), 1000);
    return () => clearTimeout(timer.current);
  }, [pending, department]);
  // Leaving the page keeps the confirmed choice: the deletion is sent at once.
  useEffect(() => () => {
    const left = pendingRef.current;
    if (left && left.left > 0) deleteRecord(left.record, department).then(() => refreshRef.current?.()).catch(() => {});
  }, [department]);

  const pressName = r => data.presses.find(p => p.id === r.press_id)?.name;
  const matching = rows
    .filter(r => r.id !== pending?.record.id)
    .filter(r => [pressName(r), data.articles.find(a => a.id === r.article_id)?.name, r.notes, r.work_order,
      isSortingOnly(r) ? translate('Tri uniquement') : translate('Production')].join(' ').toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date) || SHIFTS.indexOf(a.shift) - SHIFTS.indexOf(b.shift));
  const max = Math.max(1, Math.ceil(matching.length / PAGE_SIZE));
  const current = Math.min(page, max);

  function askDelete(r) {
    if (!pending) setConfirming(r);
  }
  function confirmDelete() {
    setError('');
    setPending({ record: confirming, left: UNDO_SECONDS });
    setConfirming(null);
  }

  const columns = [
    ['Date / poste'], ['Presse'], ['Article'], ['Numéro OF'], ['MOD'], ['Planifiées'], ['Conformes'], ['Rebuts'], ['OEE'], ['DLE'], ['État'],
  ];
  return <section className="panel history-panel">
    <div className="panel-heading">
      <div><h2>{translate('Tous les relevés ')}<span className="count">{matching.length}</span></h2><p>{translate('Retrouvez et corrigez les saisies de votre atelier.')}</p></div>
      <div className="inline-actions">
        <input aria-label={translate('Rechercher un relevé')} placeholder={translate('Rechercher une presse, un article…')} value={search} onChange={e => setSearch(e.target.value)} />
        <ExcelExport rows={matching} data={data} />
        <button className="btn" onClick={() => onExport(matching)} disabled={!matching.length}><Download size={17} />{translate('Exporter CSV')}</button>
      </div>
    </div>
    {confirming && <ConfirmDelete record={confirming} pressName={pressName(confirming)} article={data.articles.find(a => a.id === confirming.article_id)}
      onCancel={() => setConfirming(null)} onConfirm={confirmDelete} />}
    {pending && <div className="history-undo" role="status">
      <Trash2 size={17} /><span>{translate('Relevé supprimé · {0}', [`${pending.record.date} · ${translate(pending.record.shift)} · ${pressName(pending.record) || ''}`])}</span>
      <small>{pending.left} s</small>
      <button className="btn" type="button" onClick={() => { clearTimeout(timer.current); setPending(null); }}><Undo2 size={16} />{translate('Annuler')}</button>
    </div>}
    {error && <p className="error history-error" role="alert">{translate(error)}</p>}
    {evolution && <Suspense fallback={null}><HourlyEvolution key={`${evolution.record.id}:${evolution.metric}`} {...evolution} data={data} onClose={() => setEvolution(null)}/></Suspense>}
    {!matching.length ? <Empty /> : <>
      <div className="table-scroll"><table className="history-table">
        <thead><tr>{columns.map(([label]) => <th key={label}>{translate(label)}</th>)}<th><span className="sr-only">{translate('Action')}</span></th></tr></thead>
        <tbody>{matching.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map(r => {
          const c = calculate(r), a = data.articles.find(x => x.id === r.article_id);
          const hourly = r.hourly_log?.length > 0;
          return <tr key={r.id}>
            <td data-label={translate('Date / poste')}><div className="history-date-content"><div><strong>{dateLabel(r.date)} {r.date.slice(0, 4)}</strong>
              <small>{translate(r.shift)}{isSortingOnly(r) ? ` · ${translate('Tri uniquement')} · ${num(sortingHoursTotal(r), 2)} ${translate('h')}${r.sorting_operators != null ? ` · ${translate('MOD')} ${num(r.sorting_operators)}` : ''}${r.sorting_good_qty != null ? ` · ${num(r.sorting_good_qty)} ${translate('bonnes')} / ${num(r.sorting_rejects ?? 0)} ${translate('rebut')}` : ''}` : r.blocked_qty > 0 ? ` · ${num(r.blocked_qty)} ${translate('bloquées')}` : ''}</small>
              {hourly && <span className="hourly-badge" title={translate('Saisie horaire')}><Clock3 size={11} />{translate('Par heure')} · {r.hourly_log.length} h</span>}</div>
              {hourly && !isSortingOnly(r) && <div className="history-hourly-trends">
                <button type="button" className="history-trend-button" aria-label={`${translate('Évolution production')} · ${r.date} · ${translate(r.shift)}`} title={translate('Évolution production')} onClick={() => setEvolution({record:r,metric:'production'})}><span><ChartNoAxesCombined size={17}/></span><small>{translate('Production')}</small></button>
                <button type="button" className="history-trend-button" aria-label={`${translate('Évolution rebut')} · ${r.date} · ${translate(r.shift)}`} title={translate('Évolution rebut')} onClick={() => setEvolution({record:r,metric:'rejects'})}><span><ChartLine size={17}/></span><small>{translate('Rebut')}</small></button>
              </div>}
            </div></td>
            <td data-label={translate('Presse')}><span className="press-name"><Factory size={16} />{pressName(r)}</span>{r.department === "screen-printing" && <small>{r.machine_count == null ? "Machines : non renseigné" : `${r.machine_count} machine(s)`}</small>}</td>
            <td data-label={translate('Article')}><strong>{a?.name}</strong><small>{a?.code}</small></td>
            <td data-label={translate('Numéro OF')}>{r.work_order || '—'}</td>
            <td data-label={translate('MOD')}>{num(r.operator_count)}</td>
            <td data-label={translate('Planifiées')}>{num(r.planned_qty)}</td>
            <td data-label={translate('Conformes')}>{num(r.good_qty)}</td>
            <td data-label={translate('Rebuts')}>{num(c.rejects)}</td>
            <td data-label={translate('OEE')} className="numeric-emphasis">{percent(c.trs)}</td>
            <td data-label={translate('DLE')}>{percent(c.dle)}</td>
            <td data-label={translate('État')}><Badge value={c.trs} target={r.trs_target ?? target} /></td>
            <td className="history-actions">
              <button className="text-button" onClick={() => onEdit(r)}>{canWrite ? translate('Modifier') : translate('Consulter')}<ChevronRight size={14} /></button>
              {canWrite && <button className="icon-button history-delete" type="button" disabled={Boolean(pending)} aria-label={translate('Supprimer le relevé')} title={translate('Supprimer le relevé')} onClick={() => askDelete(r)}><Trash2 size={16} /></button>}
            </td>
          </tr>;
        })}</tbody>
      </table></div>
      <div className="pagination"><span>{matching.length}{translate(' relevés · ')}{current} / {max}</span><div>
        <button className="btn" disabled={current === 1} onClick={() => setPage(current - 1)}>{translate('Précédent')}</button>
        <button className="btn" disabled={current === max} onClick={() => setPage(current + 1)}>{translate('Suivant')}</button>
      </div></div>
    </>}
  </section>;
}

// Fenêtre de confirmation de l'application (remplace la boîte native du navigateur).
function ConfirmDelete({ record, pressName, article, onCancel, onConfirm }) {
  const translate = useDepartmentText();
  const cancel = useRef(null);
  useEffect(() => {
    cancel.current?.focus();
    const key = e => { if (e.key === 'Escape') onCancel(); };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onCancel]);
  const c = calculate(record);
  return createPortal(<div className="confirm-backdrop" onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
    <div className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-text">
      <span className="confirm-icon"><AlertTriangle size={22} /></span>
      <h2 id="confirm-title">{translate('Supprimer ce relevé ?')}</h2>
      <dl className="confirm-summary">
        <div><dt>{translate('Date / poste')}</dt><dd>{dateLabel(record.date)} {record.date.slice(0, 4)} · {translate(record.shift)}</dd></div>
        <div><dt>{translate('Presse')}</dt><dd>{pressName || '—'}</dd></div>
        <div><dt>{translate('Article')}</dt><dd>{article ? `${article.code} · ${article.name}` : '—'}</dd></div>
        <div><dt>{translate('Conformes')}</dt><dd>{num(record.good_qty)} · {translate('OEE')} {percent(c.trs)}</dd></div>
      </dl>
      <p id="confirm-text">{translate('Vous pourrez annuler pendant {0} secondes après la suppression.', [UNDO_SECONDS])}</p>
      <div className="confirm-actions">
        <button ref={cancel} type="button" className="btn" onClick={onCancel}>{translate('Annuler')}</button>
        <button type="button" className="btn danger" onClick={onConfirm}><Trash2 size={16} />{translate('Supprimer')}</button>
      </div>
    </div>
  </div>, document.body);
}
