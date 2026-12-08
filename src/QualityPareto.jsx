import React from 'react';
import { ResponsiveContainer, ComposedChart, Bar, Line, CartesianGrid, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts';
import { departmentConfig } from './departments.js';
import { t } from './i18n.js';
import { formatNumber as num, percent, dateLabel } from './domain.js';
import { defectKey, QUALITY_DEPARTMENTS, matchingQualityRecords } from './quality-pareto.js';

export const qualityDepartmentLabel = id => id === 'other' ? t('Autres ateliers') : t(departmentConfig(id).name === 'Sérigraphie' ? 'Décoration' : departmentConfig(id).name);

function ParetoTooltip({active,payload}) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;
  return <div className="chart-tooltip"><strong>{item.type}</strong><div>{num(item.quantity)} · {percent(item.share)}</div><div>{t('Cumul (%)')} : {percent(item.cumulative)}</div></div>;
}
function ParetoBlock({title,summary,id}) {
  return <article className="quality-pareto-block" data-quality-department={id}>
    <header><h4>{title}</h4><strong>{summary.count?num(summary.total):'—'} {t('défauts')}</strong></header>
    {summary.items.length ? <>
      <div className="quality-chart-scroll"><div className="quality-pareto-chart" style={{minWidth:Math.max(480,summary.items.length*85)}} role="img" aria-label={`${t('Pareto des défauts')} · ${title}`}><ResponsiveContainer width="100%" height="100%"><ComposedChart data={summary.items} margin={{top:18,right:12,bottom:65,left:0}}><CartesianGrid vertical={false} stroke="var(--chart-grid)"/><XAxis dataKey="type" interval={0} angle={-35} textAnchor="end" height={65} tick={{fontSize:10,fill:'var(--text-muted)'}}/><YAxis yAxisId="quantity" width={48} allowDecimals={false} tick={{fontSize:11,fill:'var(--text-muted)'}}/><YAxis yAxisId="cumulative" orientation="right" domain={[0,1]} tickFormatter={value=>`${num(value*100)}%`} width={42} tick={{fontSize:11,fill:'var(--text-muted)'}}/><Tooltip content={<ParetoTooltip/>}/><ReferenceLine yAxisId="cumulative" y={.8} stroke="var(--text-muted)" strokeDasharray="4 4"/><Bar yAxisId="quantity" dataKey="quantity" fill="#0d8d83" radius={[4,4,0,0]} maxBarSize={46} isAnimationActive={false}/><Line yAxisId="cumulative" type="linear" dataKey="cumulative" stroke="#4275c4" strokeWidth={2} dot={{r:3}} isAnimationActive={false}/></ComposedChart></ResponsiveContainer></div></div>
      <p className="comparison-chart-note">{t('Quantité de défauts')} · {t('Cumul (%)')} · {t('Seuil repère : 80 %')}</p>
      <div className="quality-table-scroll"><table><caption>{t('Détail des défauts')} · {title}</caption><thead><tr><th>{t('Type de défaut')}</th><th>{t('Quantité')}</th><th>%</th><th>{t('Cumul (%)')}</th></tr></thead><tbody>{summary.items.map(item=><tr key={item.key}><th scope="row">{item.type}</th><td>{num(item.quantity)}</td><td>{percent(item.share)}</td><td>{percent(item.cumulative)}</td></tr>)}</tbody></table></div>
    </> : <p className="comparison-chart-note">{t('Aucun défaut déclaré pour cette sélection.')}</p>}
  </article>;
}

export default function QualityPareto({data,summary,filters,onFiltersChange}) {
  const records = data?.records || [];
  const scoped = records.filter(row=>!filters.department || row.department===filters.department);
  const unique = field => [...new Set(scoped.map(row=>row[field]).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const types = [...new Map(scoped.flatMap(row=>row.defects.map(item=>[defectKey(item.type),item.type]))).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
  const ready = ['ready','empty'].includes(data?.status);
  return <section className="pr-quality" aria-label={t('Pareto des défauts')} aria-busy={!data || data.status==='loading'}>
    <header className="pr-quality-heading"><div><span className="pr-eyebrow">{t('QUALITÉ')}</span><h3>{t('Pareto des défauts')}</h3><p>{t('Données du site qualité pour les dates du rapport. Ces filtres concernent uniquement les défauts.')}</p></div><a href="https://dashboard-qualite-production.vercel.app/" target="_blank" rel="noopener noreferrer">{t('Ouvrir le site qualité')}</a></header>
    {!ready ? <p role={data?.status==='error'?'alert':'status'}>{t(data?.status==='error'?'Données qualité indisponibles. Réessayez avec Actualiser.':'Chargement des défauts qualité…')}</p> : <>
      <div className="quality-filters">
        <label>{t('Département des défauts')}<select aria-label={t('Département des défauts')} value={filters.department} onChange={event=>onFiltersChange({department:event.target.value,type:'',machine:'',article:''})}><option value="">{t('Tous les ateliers')}</option>{QUALITY_DEPARTMENTS.filter(id=>id!=='other' || records.some(row=>row.department===id)).map(id=><option value={id} key={id}>{qualityDepartmentLabel(id)}</option>)}</select></label>
        <label>{t('Type de défaut')}<select aria-label={t('Type de défaut')} value={filters.type} onChange={event=>onFiltersChange({...filters,type:event.target.value})}><option value="">{t('Tous')}</option>{types.map(([key,type])=><option value={key} key={key}>{type}</option>)}</select></label>
        {['machine','article'].map(field=><label key={field}>{t(field==='machine'?'Équipement des défauts':'Article des défauts')}<select aria-label={t(field==='machine'?'Équipement des défauts':'Article des défauts')} value={filters[field]} onChange={event=>onFiltersChange({...filters,[field]:event.target.value})}><option value="">{t('Tous')}</option>{unique(field).map(value=><option key={value} value={value}>{value}</option>)}</select></label>)}
      </div>
      {data.status==='empty' && <p role="status">{t('Aucune saisie qualité pour cette période.')}</p>}
      {summary.reviewCount>0 && <p className="quality-warning" role="status">{t('{0} saisie(s) qualité à vérifier : détail des défauts incomplet ou différent du rebut déclaré.',[num(summary.reviewCount)])}</p>}
      <ParetoBlock title={filters.department?qualityDepartmentLabel(filters.department):t('Tous les ateliers')} summary={summary} id="total"/>
      {!filters.department && <div className="quality-departments">{summary.departments.filter(item=>item.id!=='other' || records.some(row=>row.department==='other')).map(item=><ParetoBlock key={item.id} title={qualityDepartmentLabel(item.id)} summary={item} id={item.id}/>)}</div>}
      {summary.total>0 && <details className="quality-source-details"><summary>{t('Voir les saisies qualité')}</summary><div className="quality-source-list">{matchingQualityRecords(records,filters).filter(row=>row.defects.length).map(row=><article className="quality-source" key={row.id}><header><strong>{dateLabel(row.date)} · {qualityDepartmentLabel(row.department)}</strong><span>{row.machine} · {row.article}</span>{row.workOrder && <small>{t('Numéro OF')} : {row.workOrder}</small>}</header><ul>{row.defects.filter(item=>!filters.type || defectKey(item.type)===filters.type).map(item=><li key={item.type}>{item.type} : <strong>{num(item.quantity)}</strong></li>)}</ul></article>)}</div></details>}
      <p className="comparison-chart-note">{t('Les défauts qualité ne sont pas additionnés aux rebuts de production et ne modifient pas l’OEE ou le DLE.')}</p>
    </>}
  </section>;
}
