import React, { useEffect, useRef, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, YAxis, XAxis, Tooltip } from 'recharts';
import { fetchQualityDefects, qualityReport, emptyQualityFilters } from './quality-pareto.js';
import QualityPareto, { qualityDepartmentLabel } from './QualityPareto.jsx';
import { formatNumber as num, dateLabel } from './domain.js';
import { t } from './i18n.js';
import './production-report.css';
import './quality-overview.css';

const colors = ['#188b7a','#c65362','#5c7892','#c59036','#6879b4','#77858d'];
const shortName = item => ({metallization:t('Métall.'),assembly:t('Assembl.'),'screen-printing':t('Décor.')})[item.id] || item.name;
const activate = (event,action) => { if (event.key==='Enter' || event.key===' ') { event.preventDefault();action(); } };

function DepartmentBar({x,y,width,height,payload,onSelect}) {
  if (!payload) return null;
  return <g className="quality-overview-bar" role="button" tabIndex={0} data-quality-bar={payload.id} aria-label={`${payload.name} · ${payload.count?num(payload.total):'—'} ${t('défauts')}`} onClick={()=>onSelect(payload.id)} onKeyDown={event=>activate(event,()=>onSelect(payload.id))}>
    <rect x={x} y={height>0?y:y-12} width={width} height={Math.max(height,12)} fill="transparent"/>
    {height>0 && <rect x={x} y={y} width={width} height={height} rx={4} fill={payload.color}/>}
    <text x={x+width/2} y={y-7} textAnchor="middle" fill="var(--text)" fontSize={12} fontWeight={800}>{payload.count?num(payload.total):'—'}</text>
  </g>;
}
function OverviewTooltip({active,payload}) {
  const item=payload?.[0]?.payload;
  if (!active || !item) return null;
  return <div className="chart-tooltip"><strong>{item.name}</strong><div>{item.count?`${num(item.total)} ${t('défauts')}`:t('Aucune saisie qualité pour cette période.')}</div><small>{t('Cliquez pour voir tous les défauts.')}</small></div>;
}

function DepartmentParetoDialog({data,department,from,to,onClose}) {
  const dialog=useRef(null);
  const [filters,setFilters]=useState(()=>({...emptyQualityFilters(),department}));
  useEffect(()=>{
    const previous=document.activeElement,overflow=document.body.style.overflow;
    dialog.current?.showModal();document.body.style.overflow='hidden';
    return ()=>{document.body.style.overflow=overflow;previous?.focus();};
  },[]);
  return <dialog ref={dialog} className="production-report quality-overview-dialog" aria-labelledby="quality-overview-title" onClose={onClose} onKeyDown={event=>{if(event.key==='Escape')event.stopPropagation();}}>
    <header className="pr-header"><div><span className="pr-eyebrow">{t('QUALITÉ')}</span><h2 id="quality-overview-title">{t('Pareto des défauts')} · {filters.department?qualityDepartmentLabel(filters.department):t('Tous les ateliers')}</h2><p>{dateLabel(from)}{from!==to?` – ${dateLabel(to)}`:''}</p></div><button type="button" className="icon-button" aria-label={t('Fermer')} onClick={()=>dialog.current?.close()}><X size={20}/></button></header>
    <QualityPareto data={data} summary={qualityReport(data.records,filters)} filters={filters} onFiltersChange={setFilters}/>
  </dialog>;
}

export default function QualityOverview({from,to}) {
  const [result,setResult]=useState(null),[reload,setReload]=useState(0),[selected,setSelected]=useState(null);
  const key=`${from}:${to}`;
  const current=result?.key===key?result:{status:'loading'};
  const valid=Boolean(from && to && from<=to);
  useEffect(()=>{
    const controller=new AbortController();
    setResult({key,status:'loading'});setSelected(null);
    if (valid) fetchQualityDefects(from,to,{signal:controller.signal})
      .then(data=>{if(!controller.signal.aborted)setResult({...data,key});})
      .catch(()=>{if(!controller.signal.aborted)setResult({key,status:'error'});});
    return ()=>controller.abort();
  },[key,reload]);
  const ready=['ready','empty'].includes(current.status);
  const summary=qualityReport(current.records || []);
  const points=summary.departments.filter(item=>item.id!=='other' || item.count).map((item,index)=>({...item,name:qualityDepartmentLabel(item.id),color:colors[index]}));
  return <section className="quality-overview" aria-label={t('Défauts par département')} aria-busy={valid && current.status==='loading'}>
    <header><div><h3>{t('Défauts par département')}</h3><span>{t('Cliquez pour voir tous les défauts.')}</span></div><div className="quality-overview-actions">{ready && <strong>{current.status==='empty'?'—':num(summary.total)} <small>{t('défauts')}</small></strong>}<button type="button" className="icon-button" disabled={!valid || current.status==='loading'} aria-label={t('Actualiser les défauts')} onClick={()=>setReload(value=>value+1)}><RefreshCw size={15}/></button></div></header>
    {!valid ? <p className="comparison-chart-note">{t('Choisissez une date valide.')}</p> : !ready ? <p className="comparison-chart-note" role={current.status==='error'?'alert':'status'}>{t(current.status==='error'?'Données qualité indisponibles. Réessayez avec Actualiser.':'Chargement des défauts qualité…')}</p> : <>
      <div className="quality-overview-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={points} margin={{top:24,right:12,bottom:0,left:0}}><CartesianGrid vertical={false} stroke="var(--chart-grid)"/><XAxis dataKey="name" tick={false} tickLine={false} axisLine={false} height={1}/><YAxis allowDecimals={false} width={40} tick={{fontSize:10,fill:'var(--text-muted)'}} axisLine={false} tickLine={false}/><Tooltip content={<OverviewTooltip/>} cursor={{fill:'var(--surface-soft)'}}/><Bar dataKey="total" maxBarSize={56} isAnimationActive={false} shape={props=><DepartmentBar {...props} onSelect={setSelected}/>}/></BarChart></ResponsiveContainer></div>
      <div className="quality-overview-departments" style={{gridTemplateColumns:`repeat(${points.length},minmax(0,1fr))`}}>{points.map(item=><button type="button" data-quality-summary-department={item.id} key={item.id} title={item.name} onClick={()=>setSelected(item.id)} aria-label={`${item.name} · ${item.count?num(item.total):'—'} ${t('défauts')}`}><i style={{background:item.color}}/><span className="quality-overview-name">{item.name}</span><span className="quality-overview-short" aria-hidden="true">{shortName(item)}</span></button>)}</div>
      {current.status==='empty' && <p className="comparison-chart-note">{t('Aucune saisie qualité pour cette période.')}</p>}
    </>}
    {selected && ready && <DepartmentParetoDialog data={current} department={selected} from={from} to={to} onClose={()=>setSelected(null)}/>}
  </section>;
}
