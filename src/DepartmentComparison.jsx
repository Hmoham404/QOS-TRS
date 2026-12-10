import React, { lazy, Suspense, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { DEPARTMENTS } from './DepartmentSwitcher.jsx';
import { loadData } from './data.js';
import { aggregate, formatNumber as num, percent, ratio, today } from './domain.js';
import { shiftDate } from './daily.js';
import { t } from './i18n.js';
import MachineSelector from './MachineSelector.jsx';
import { metricStatus } from './metric-status.js';
import { COMPARISON_GROUPS, comparisonData } from './comparison-groups.js';
import ComparisonScope from './ComparisonScope.jsx';
import { factorySummary } from './factory-summary.js';
import QualitySortingCard from './QualitySortingCard.jsx';
import { fetchQualitySorting, sortingSummary } from './quality-sorting.js';
import QualityOverview from './QualityOverview.jsx';
import { fetchRhPointage, comparisonRhPointage } from './rh-pointage.js';
import './department-comparison.css';
const MetricDetails = lazy(() => import('./MetricDetails.jsx'));
const ComparisonTrend = lazy(() => import('./ComparisonTrend.jsx'));
const RhPointageDetails = lazy(() => import('./RhPointageDetails.jsx'));
const BlockedResolution = lazy(() => import('./BlockedResolution.jsx'));

export default function DepartmentComparison({ meeting = false, onRecordsChanged = () => {} }) {
  const [results, setResults] = useState({});
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [dateMode, setDateMode] = useState('day');
  const [trend, setTrend] = useState(null);
  const [calculation, setCalculation] = useState(null);
  const [machines, setMachines] = useState({});
  const [activities, setActivities] = useState({});
  const [sortingDepartment, setSortingDepartment] = useState('');
  const [rh,setRh] = useState({status:'loading'});
  const [rhReload,setRhReload] = useState(0);
  const [rhDetails,setRhDetails] = useState(null);
  const [blockedDetails,setBlockedDetails] = useState(null);
  function updateResolvedRecord(record) {
    setResults(current=>{
      const existing=current[record.department];
      if(!existing?.data) return current;
      return {...current,[record.department]:{...existing,data:{...existing.data,records:existing.data.records.map(row=>row.id===record.id?record:row)}}};
    });
    onRecordsChanged();
  }
  const rhKey=`${from}:${to}`;
  const currentRh=rh.key===rhKey?rh:{status:'loading'};
  useEffect(()=>{
    const controller=new AbortController();
    setRh({key:rhKey,status:'loading'});
    fetchRhPointage(from,to,{signal:controller.signal}).then(data=>{
      if (!controller.signal.aborted) setRh({...data,key:rhKey});
    }).catch(()=>{if (!controller.signal.aborted) setRh({key:rhKey,status:'error'});});
    return ()=>controller.abort();
  },[rhKey,rhReload]);
  const selectDay = date => { setFrom(date); setTo(date); };
  const moveDay = days => selectDay(shiftDate(from === to && from ? from : today(), days));
  useEffect(() => {
    let active = true;
    setResults({});
    for (const department of DEPARTMENTS) {
      loadData(department.id, { maxAge: 30000 }).then(data => {
        if (active) setResults(current => ({ ...current, [department.id]: { data } }));
      }).catch(error => {
        if (active) setResults(current => ({ ...current, [department.id]: { error: error.message } }));
      });
    }
    return () => { active = false; };
  }, []);
  const inPeriod = row => (!from || row.date >= from) && (!to || row.date <= to);
  const factoryReady = DEPARTMENTS.every(({ id }) => results[id]?.data);
  const factoryError = DEPARTMENTS.some(({ id }) => results[id]?.error);
  const factoryOffline = DEPARTMENTS.some(({ id }) => results[id]?.data?.offline);
  const factory = factorySummary(DEPARTMENTS.flatMap(({id}) => results[id]?.data ? [{...results[id].data, department:id}] : []), from, to);
  const factoryTotals = factory.totals;
  const openFactoryMetric = (metric, label) => setCalculation({metric, label, department:t('Tous les ateliers'), rows:factory.rows, presses:factory.presses, articles:factory.articles, factory});
  const [qualitySorting,setQualitySorting] = useState({status:'loading'});
  const [sortingReload,setSortingReload] = useState(0);
  const sortingKey = `${from}:${to}`;
  const currentSorting = qualitySorting.key === sortingKey ? qualitySorting : {status:'loading'};
  useEffect(() => {
    const controller=new AbortController();
    setQualitySorting({key:sortingKey,status:'loading'});
    fetchQualitySorting(from,to,{signal:controller.signal}).then(data=>{
      if (!controller.signal.aborted) setQualitySorting({...data,key:sortingKey});
    }).catch(()=>{if (!controller.signal.aborted) setQualitySorting({key:sortingKey,status:'error'});});
    return ()=>controller.abort();
  },[sortingKey,sortingReload]);
  const sortingTotal = sortingSummary(currentSorting.records || []).personHours;
  const sortingCard = <QualitySortingCard key="sorting" result={currentSorting} department={sortingDepartment} onDepartmentChange={setSortingDepartment} onRefresh={()=>setSortingReload(value=>value+1)}/>;
  const factoryMetrics = [
    ['OEE', percent(factoryTotals.trs)],
    ['DLE', percent(factoryTotals.dle)],
    ['% Rebut', percent(ratio(factoryTotals.rejects, factoryTotals.total))],
    ['Heures de tri', sortingTotal != null ? `${num(sortingTotal, 2)} ${t('h')}` : '—'],
  ];
  return <section className="department-comparison" aria-label={t('Comparaison des départements')}>
    <div className="comparison-intro"><div className="comparison-factory"><dl className="comparison-factory-metrics" aria-label={t('Indicateurs globaux de l’usine')} aria-busy={!factoryReady && !factoryError}>{factoryMetrics.slice(0, 3).map(([label, value], index) => <div key={label}><dt>{t(label)}</dt><dd><button type="button" disabled={!factoryReady} aria-label={`${t(label)} · ${t('Tous les ateliers')} · ${t('Données du calcul')}`} onClick={() => openFactoryMetric(['trs','dle','rejects'][index], label)}>{factoryReady ? value : '—'}</button></dd></div>)}</dl>{!factoryReady && <p role={factoryError ? 'alert' : 'status'}>{t(factoryError ? 'Données indisponibles' : 'Chargement des données…')}</p>}{factoryReady && factoryOffline && <p>{t('Copie hors connexion')}</p>}</div><dl className="comparison-sorting"><div><dt>{t(factoryMetrics[3][0])}</dt><dd>{factoryMetrics[3][1]}</dd></div></dl><div className="comparison-filters"><div className="comparison-period"><span className="comparison-filter-label">{t('Période')}</span><div className="comparison-mode" role="group" aria-label={t('Période')}><button type="button" aria-pressed={dateMode === 'day'} onClick={() => { setDateMode('day'); selectDay(from || today()); }}>{t('Jour')}</button><button type="button" aria-pressed={dateMode === 'period'} onClick={() => setDateMode('period')}>{t('Période')}</button></div></div>{dateMode === 'day' ? <div className="comparison-day"><button type="button" aria-label={t('Jour précédent')} onClick={() => moveDay(-1)}><ChevronLeft size={18}/></button><label>{t('Date analysée')}<input type="date" aria-label={t('Date analysée')} value={from} onChange={e => { if (e.target.value) selectDay(e.target.value); }} /></label><button type="button" aria-label={t('Jour suivant')} onClick={() => moveDay(1)}><ChevronRight size={18}/></button></div> : <><label>{t('Du')}<input type="date" aria-label={t('Date de début')} value={from} max={to || undefined} onChange={e => setFrom(e.target.value)} /></label><label>{t('au')}<input type="date" aria-label={t('Date de fin')} value={to} min={from || undefined} onChange={e => setTo(e.target.value)} /></label></>}</div></div>
    <QualityOverview from={from} to={to}/>
    <div className="comparison-chart-note"><button type="button" className="btn" aria-label="Actualiser le pointage RH" disabled={currentRh.status==='loading'} onClick={()=>setRhReload(value=>value+1)}><RefreshCw size={15}/>Actualiser le pointage RH</button> <span role={currentRh.status==='error'?'alert':'status'}>{currentRh.status==='loading'?'Chargement du pointage MOD Production…':currentRh.status==='error'?'Pointage RH indisponible. Réessayez avec Actualiser.':`Source RH · MOD Production · ${currentRh.hours==null?'Heures indisponibles':num(currentRh.hours,2)+' h au total'}${currentRh.status==='partial'?' · Pointage incomplet':''}`}</span>{currentRh.departments?.other?.hours>0 && <span> · {num(currentRh.departments.other.hours,2)} h non affectées à un atelier (service RH Autres)</span>}</div>
    <div className="comparison-list">{COMPARISON_GROUPS.map(group => {
      const {id, name} = group;
      const Icon = DEPARTMENTS.find(department => department.id === id).icon;
      const activityId = activities[id] || '';
      const activity = group.activities.find(item => item.id === activityId);
      const result = comparisonData(group, results, activityId);
      const periodRows = result?.data?.records.filter(inPeriod) || [];
      const selectedMachine = machines[id] || '';
      const machineRows = result?.data?.records.filter(row => !selectedMachine || row.press_id === selectedMachine) || [];
      const rows = machineRows.filter(inPeriod);
      if (meeting && !result.pending && !result.error && !rows.length) return null;
      const machine = result?.data?.presses.find(press => press.id === selectedMachine);
      const scopeName = activity ? `${t(name)} · ${t(activity.name)}` : t(name);
      const trendDepartment = machine ? `${scopeName} · ${machine.name}` : scopeName;
      const totals = aggregate(rows);
      const clocked = comparisonRhPointage(currentRh,group,activityId,selectedMachine);
      return <article className="comparison-card" data-department={id} key={id}>
        <div className="comparison-card-header"><div className="comparison-heading-group"><div className="comparison-name"><span className="comparison-icon"><Icon size={20}/></span><ComparisonScope group={group} value={activityId} onChange={value => { setActivities(current => ({...current, [id]: value})); setMachines(current => ({...current, [id]: ''})); }}/></div>{!result.pending && !result.error && <MachineSelector presses={result.data.presses} rows={periodRows} records={result.data.records} value={selectedMachine} onChange={value => setMachines(current => ({...current, [id]: value}))} department={name}/>}</div><span className="comparison-count">{!result.pending && !result.error ? `${num(rows.length)} ${t('relevés')}` : ''}</span></div>
        {result.error ? <p className="comparison-state comparison-error" role="alert">{t('Données indisponibles')} : {result.error}</p> : result.pending ? <p className="comparison-state" role="status">{t('Chargement des données…')}</p> : <>
          {result.data.offline && <p className="comparison-offline">{t('Copie hors connexion')}</p>}
          <div className="comparison-metrics">{[['OEE','trs'],['Disponibilité','availability'],['Performance','performance'],['Qualité','quality']].map(([label,metric],i) => { const value=totals[metric]; return <button type="button" className={i===0?'comparison-metric primary':'comparison-metric'} data-status={metric === 'trs' ? metricStatus(value, metric, id) : undefined} key={label} aria-label={`${t(label)} · ${t(name)} · ${t(metric === 'performance' ? 'Données du calcul' : 'Voir la courbe')}`} onClick={() => metric === 'performance' ? setCalculation({department:trendDepartment,metric,label,rows,trendRows:machineRows,presses:result.data.presses,articles:result.data.articles}) : setTrend({department:trendDepartment,metric,label,rows:machineRows,presses:result.data.presses,articles:result.data.articles})}><span>{t(label)}</span><strong>{percent(value)}</strong><div className="comparison-track"><i style={{width: `${Math.max(0, Math.min(100, (value ?? 0)*100))}%`}} /></div></button>; })}</div>
          <div className="comparison-metrics comparison-labor">
            <button type="button" className="comparison-metric" data-status={metricStatus(totals.dle, 'dle', id)} aria-label={`${t('DLE')} · ${t(name)} · ${t('Voir la courbe')}`} onClick={() => setTrend({department:trendDepartment,metric:'dle',label:'DLE',rows:machineRows,presses:result.data.presses,articles:result.data.articles})}><span>{t('DLE')}</span><strong>{percent(totals.dle)}</strong><div className="comparison-track"><i style={{width: `${Math.max(0, Math.min(100, (totals.dle ?? 0)*100))}%`}} /></div></button>
            <div className="comparison-metric comparison-time"><span>{t('Heures gammes')}</span><strong>{num(totals.earned, 2)} <small>{t('h')}</small></strong></div>
            <div className="comparison-metric comparison-time"><span>{t('Heures déclarées')}</span><strong>{num(totals.labor, 2)} <small>{t('h')}</small></strong></div>
            <button type="button" className="comparison-metric comparison-time" data-testid={`rh-hours-${id}`} aria-label={`Heures de pointage · ${scopeName} · Liste des MOD`} disabled={['unallocated','loading','error','unavailable'].includes(clocked.status)} onClick={()=>setRhDetails({from,to,group,activityId,label:scopeName})}><span>{t('Heures de pointage')}</span><strong>{clocked.hours==null?'—':num(clocked.hours,2)} <small>{t('h')}</small></strong></button>
          </div>
          <div className="comparison-metrics comparison-quality">
            <div className="comparison-metric" data-status={metricStatus(ratio(totals.rejects, totals.total), 'rejects', id)}><span>{t('% Rebut')}</span><strong>{percent(ratio(totals.rejects, totals.total))}</strong><div className="comparison-track"><i style={{width: `${Math.max(0, Math.min(100, (ratio(totals.rejects, totals.total) ?? 0) * 100))}%`}} /></div></div>
            <div className="comparison-metric comparison-time"><span>{t('Pièces conformes')}</span><strong>{num(totals.good)}</strong></div>
            <div className="comparison-metric comparison-time"><span>{t('Pièces rebutées')}</span><strong>{num(totals.rejects)}</strong></div>
            <button type="button" className="comparison-metric comparison-time" data-testid={`blocked-qty-${id}`} data-status={totals.blocked>0?'red':undefined} aria-label={`Pièces bloquées · ${scopeName} · Traiter`} onClick={()=>setBlockedDetails({rows,label:trendDepartment})}><span>{t('Pièces bloquées')}</span><strong>{num(totals.blocked)}</strong></button>
          </div>
          {!rows.length && <p className="comparison-empty">{t('Aucun relevé pour cette période.')}</p>}
        </>}
      </article>;
    })}{(!meeting || !factoryReady || (currentSorting.records?.length > 0 || currentSorting.status === "error")) && sortingCard}</div>
    {meeting && factoryReady && !factory.rows.length && <p className="comparison-state">{t('Aucun relevé pour cette période.')}</p>}
    {calculation && <Suspense fallback={null}><MetricDetails {...calculation} onClose={() => setCalculation(null)} onTrend={calculation.factory ? undefined : () => { setTrend({...calculation, rows:calculation.trendRows}); setCalculation(null); }}/></Suspense>}
    {rhDetails && <Suspense fallback={null}><RhPointageDetails {...rhDetails} onClose={()=>setRhDetails(null)}/></Suspense>}
    {blockedDetails && <Suspense fallback={null}><BlockedResolution {...blockedDetails} onSaved={updateResolvedRecord} onClose={()=>setBlockedDetails(null)}/></Suspense>}
    {trend && <Suspense fallback={<div role="status">{t('Chargement des données…')}</div>}><ComparisonTrend {...trend} onClose={() => setTrend(null)} /></Suspense>}
  </section>;
}
