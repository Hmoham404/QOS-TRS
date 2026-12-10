import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { fetchRhPointage, comparisonRhPointage } from './rh-pointage.js';
import { formatNumber as num, dateLabel } from './domain.js';
import { departmentConfig } from './departments.js';

export default function RhPointageDetails({from,to,group,activityId,label,onClose}) {
  const dialog=useRef(null);
  const [result,setResult]=useState({status:'loading'});
  useEffect(()=>{
    const previous=document.activeElement;
    dialog.current?.showModal();
    const controller=new AbortController();
    fetchRhPointage(from,to,{signal:controller.signal,details:true}).then(data=>{
      if (!controller.signal.aborted) setResult(data);
    }).catch(()=>{if (!controller.signal.aborted) setResult({status:'error'});});
    return ()=>{controller.abort();previous?.focus();};
  },[from,to]);
  const activity=group.activities.find(item=>item.id===activityId);
  const sources=activity?[activity.source]:group.sources;
  const people=(result.people || []).filter(person=>sources.includes(person.department)).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  const total=comparisonRhPointage(result,group,activityId).hours;
  return <dialog ref={dialog} className="comparison-dialog" aria-labelledby="rh-details-title" onClose={onClose}>
    <div className="comparison-dialog-header"><div><span className="comparison-index">{label}</span><h2 id="rh-details-title">Pointage MOD · Liste et heures</h2><p>{dateLabel(from)}{from!==to?` – ${dateLabel(to)}`:''}</p></div><button type="button" className="comparison-close" aria-label="Fermer" onClick={()=>dialog.current?.close()}><X size={20}/></button></div>
    {result.status==='loading'?<p role="status">Chargement des MOD…</p>:result.status==='error'?<p role="alert">Liste des MOD indisponible. Fermez puis réessayez.</p>:<>
      <p className="comparison-chart-note">{people.length} MOD · Total : <strong>{total==null?'—':num(total,2)} h</strong></p>
      {(result.status==='partial' || people.some(person=>person.reviewCount>0)) && <p className="comparison-chart-note">Les heures affichées correspondent aux pointages validés. Les pointages restant à vérifier sont signalés dans la liste.</p>}
      <div className="trend-records" tabIndex={0} role="region" aria-label="Liste des MOD et heures de pointage"><table><thead><tr><th scope="col">MOD</th><th scope="col">Atelier</th><th scope="col">Heures de pointage</th></tr></thead><tbody>{people.map(person=><tr key={person.id}><th scope="row">{person.name}{person.reviewCount>0 && <small> · À vérifier ({person.reviewCount})</small>}</th><td>{person.department==='other'?'Autres':departmentConfig(person.department).name}</td><td>{person.hours==null?'—':num(person.hours,2)} h</td></tr>)}</tbody></table></div>
      {!people.length && <p>Aucun MOD avec pointage pour cette période et ce service.</p>}
    </>}
  </dialog>;
}
