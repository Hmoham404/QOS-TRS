import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { metricBreakdown } from './trend-detail.js';
import { formatNumber as num, percent, dateLabel, ratio } from './domain.js';
import { departmentConfig } from './departments.js';
import { getLocale, t } from './i18n.js';
import './department-comparison.css';

const inputFields = {
  performance: [['good_qty','Pièces conformes'],['startup_rejects','Rebuts démarrage'],['production_rejects','Rebuts production'],['blocked_qty','Pièces bloquées'],['cycle_seconds','Cycle (s/pièce)'],['opening_min','Ouverture (min)'],['planned_min','Arrêts planifiés (min)']],
  trs: [['good_qty','Pièces conformes'],['cycle_seconds','Cycle (s/pièce)'],['opening_min','Ouverture (min)'],['planned_min','Arrêts planifiés (min)']],
  quality: [['good_qty','Pièces conformes'],['startup_rejects','Rebuts démarrage'],['production_rejects','Rebuts production'],['blocked_qty','Pièces bloquées']],
  rejects: [['good_qty','Pièces conformes'],['startup_rejects','Rebuts démarrage'],['production_rejects','Rebuts production'],['blocked_qty','Pièces bloquées']],
  availability: [['opening_min','Ouverture (min)'],['planned_min','Arrêts planifiés (min)']],
  dle: [['good_qty','Pièces conformes'],['standard_seconds','Standard (s/pièce)'],['operator_count','Nombre MOD'],['labor_duration_hours','Durée de travail par opérateur']],
};

export default function MetricDetails({ rows, metric, label, department, presses = [], articles = [], factory, onClose, onTrend }) {
  const dialog = useRef(null);
  const detail = metricBreakdown(rows, metric, { start: '', end: '9999-12-31' });
  if (factory && metric === 'trs') {
    Object.assign(detail, {
      numerator: factory.oeeWeightedSum,
      denominator: factory.oeeQuantity,
      numeratorLabel: 'Somme (OEE département × quantité conforme)',
      denominatorLabel: 'Pièces conformes',
      value: factory.totals.trs,
    });
  }
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current?.showModal();
    return () => previous?.focus();
  }, []);
  return <dialog ref={dialog} className="comparison-dialog metric-details" aria-labelledby="metric-detail-title" onClose={onClose}>
    <div className="comparison-dialog-header"><div><span className="comparison-index">{department}</span><h2 id="metric-detail-title">{t(label)} · {t('Données du calcul')}</h2></div><button type="button" className="comparison-close" aria-label={t('Fermer')} onClick={() => dialog.current?.close()}><X size={20}/></button></div>
    <div className="trend-formula"><span>{t(detail.numeratorLabel)}<b>{num(detail.numerator, 3)}</b></span><span>÷</span><span>{t(detail.denominatorLabel)}<b>{num(detail.denominator, 3)}</b></span><span>× 100 = <b data-testid="metric-detail-value">{percent(detail.value)}</b></span></div>
    {factory && <>
      <p className="comparison-chart-note">{t(metric === 'dle' ? 'DLE usine = total des heures gagnées ÷ total des heures MOD travaillées × 100. Chaque opération conserve son standard de main-d’œuvre.' : metric === 'trs' ? 'OEE usine = somme (OEE département × quantité conforme) ÷ somme des quantités conformes.' : 'Rebut des opérations : pièces rebutées ÷ quantité totale traitée × 100. Un produit peut être compté à plusieurs opérations ; ce taux ne mesure pas le rebut des produits finis.')}</p>
      {metric === 'dle' && <p className="comparison-chart-note">{t('Répartissez les heures des opérateurs entre leurs activités : les mêmes heures ne doivent être saisies qu’une seule fois. Les relevés historiques sans effectif utilisent leurs heures MOD enregistrées.')}</p>}
      <div className="factory-contributions" aria-label={t('Contribution des départements')}>{factory.departments.map(item => {
        const s = item.totals;
        const weight = metric === 'trs' ? item.oeeWeight : metric === 'dle' ? item.dleWeight : item.rejectsWeight;
        const numerator = metric === 'trs' ? (s.trs == null ? null : s.trs * s.good) : metric === 'dle' ? s.earned : s.rejects;
        const denominator = metric === 'trs' ? s.good : metric === 'dle' ? s.labor : s.total;
        const rate = metric === 'trs' ? s.trs : ratio(numerator, denominator);
        return <article className="metric-source" data-source-department={item.id} key={item.id}><header><strong>{t(departmentConfig(item.id).name)}</strong></header><dl><div><dt>{t(metric === 'rejects' ? 'Pièces rebutées' : metric === 'trs' ? 'OEE × quantité conforme' : 'Heures gammes')}</dt><dd>{num(numerator, 3)}</dd></div><div><dt>{t(metric === 'rejects' ? 'Quantité totale' : metric === 'trs' ? 'Pièces conformes' : 'Heures MOD travaillées')}</dt><dd>{num(denominator, 3)}</dd></div><div><dt>{t('Poids dans le calcul')}</dt><dd data-weight={weight ?? ''}>{percent(weight)}</dd></div></dl><p className="metric-source-result">{t(label)} : {percent(rate)}</p></article>;
      })}</div>
    </>}
    {metric === 'performance' && <p className="comparison-chart-note">{t('Performance = somme (quantité totale × cycle par pièce) ÷ somme ((ouverture − arrêts planifiés) × 60) × 100.')}</p>}
    <p className="comparison-chart-note">{t('Uniquement les saisies des dates, activités et équipements sélectionnés.')}</p>
    {onTrend && <button type="button" className="btn" onClick={onTrend}>{t('Voir la courbe')}</button>}
    <div className="metric-source-list">{detail.rows.map(({ row, calculated: c }) => {
      const article = articles.find(a => a.id === row.article_id && (!a.department || a.department === row.department));
      return <article className="metric-source" key={`${row.department}:${row.id}`}>
        <header><strong>{dateLabel(row.date)} · {t(row.shift)}</strong><span>{presses.find(p => p.id === row.press_id)?.name || row.press_id} · {article ? `${article.code} · ${article.name}` : row.article_id}</span>{row.work_order && <small>{t('Numéro OF')} : {row.work_order}</small>}</header>
        <dl>{row.department === "screen-printing" && <div><dt>Machines affectées</dt><dd>{row.machine_count ?? "Non renseigné (historique)"}</dd></div>}{inputFields[metric].map(([key, title]) => <div key={key}><dt>{t(title)}</dt><dd>{row[key] == null ? '—' : new Intl.NumberFormat(getLocale(), {maximumFractionDigits:6}).format(row[key])}</dd></div>)}{metric === 'availability' && <div><dt>{t('Arrêts non planifiés (min)')}</dt><dd>{num(c.required - c.runtime, 2)}</dd></div>}{metric === 'dle' && <div><dt>{t('Heures déclarées')}</dt><dd>{num(c.labor, 2)}</dd></div>}</dl>
        <p className="metric-source-result">{metric === 'performance' ? `${num(c.total)} × ${new Intl.NumberFormat(getLocale(), {maximumFractionDigits:6}).format(row.cycle_seconds)} ÷ (${num(c.machineRequired)} × 60) × 100 = ${percent(c.performance)}` : `${t(label)} : ${percent(metric === 'rejects' ? ratio(c.rejects, c.total) : c[metric])}`}</p>
        {row.notes && <p className="comparison-chart-note">{row.notes}</p>}
      </article>;
    })}</div>
    {!detail.rows.length && <p className="comparison-chart-empty">{t('Aucun relevé pour cette période.')}</p>}
  </dialog>;
}
