import React from 'react';
import { Filter, RefreshCw } from 'lucide-react';
import { DEPARTMENTS } from './DepartmentSwitcher.jsx';
import { sortingSummary } from './quality-sorting.js';
import { formatNumber as num } from './domain.js';
import { t } from './i18n.js';

export default function QualitySortingCard({result,department,onDepartmentChange,onRefresh}) {
  const ready=['ready','empty'].includes(result.status), summary=sortingSummary(result.records || [],department);
  const value=(v,decimals=0)=>v==null?'—':num(v,decimals);
  return <article className="comparison-card comparison-sorting-card" aria-label="Tri du tableau de bord qualité">
    <div className="comparison-card-header"><div className="comparison-heading-group"><div className="comparison-name"><span className="comparison-icon"><Filter size={20}/></span><div><h3>{t('Tri')}</h3><span className="comparison-scope">Source : tableau de bord qualité</span></div></div><select className="comparison-machine-trigger comparison-sorting-select" aria-label={t('Atelier du tri')} value={department} onChange={e=>onDepartmentChange(e.target.value)}><option value="">{t('Tous les ateliers')}</option>{DEPARTMENTS.map(item=><option key={item.id} value={item.id}>{t(item.name)}</option>)}<option value="other">Autres départements</option></select></div><button type="button" className="icon-button" aria-label="Actualiser le tri qualité" disabled={result.status==='loading'} onClick={onRefresh}><RefreshCw size={16}/></button></div>
    {!ready ? <p role={result.status==='error'?'alert':'status'}>{result.status==='error'?'Tri qualité indisponible. Réessayez avec Actualiser.':'Chargement du tri qualité…'}</p> : <>
      <p className="comparison-count">{summary.count} opérations de tri</p>
      <div className="comparison-metrics">{[['Heures de tri',value(summary.personHours,2)+' h'],['Jours-personnes',value(summary.personHours == null ? null : summary.personHours / 8,2)],['Quantité conforme',value(summary.good)],['Rebut après tri',value(summary.rejects)]].map(([label,total])=><div className="comparison-metric comparison-time" key={label}><span>{label}</span><strong>{total}</strong></div>)}</div>
      <p className="comparison-chart-note">Durée cumulée des opérations : {value(summary.hours,2)} h. Heures-personnes = durée × effectif. Jours-personnes = heures-personnes de tri ÷ 8. Les anciens tris QOS ne sont pas additionnés.</p>
      {!summary.count && <p>{t('Aucun tri pour cette période.')}</p>}
      {summary.review && <p role="alert">Certaines opérations sont incomplètes ou à vérifier dans le tableau de bord qualité. Les totaux incomplets sont indiqués par un tiret.</p>}
      {summary.count>0 && <details className="sorting-team-detail"><summary>{t('Détail des équipes de tri')}</summary>{summary.rows.map(row=><p key={row.id}>{row.date} · {t(DEPARTMENTS.find(d=>d.id===row.department)?.name || 'Autres départements')} · {row.client} {row.article} : {value(row.operators)} × {value(row.hours,2)} h = <strong>{value(row.personHours,2)} h</strong> · Conformes : {value(row.good)} · Rebut : {value(row.rejects)}</p>)}</details>}
    </>}
  </article>;
}
