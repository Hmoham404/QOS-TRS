import React, {useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {loadData,saveRecord} from './data.js';
import {resolveBlocked,blockedDecisions} from './blocked-resolution.js';
import {formatNumber as num,dateLabel} from './domain.js';

export default function BlockedResolution({rows,label,onSaved,onClose}) {
  const recordKey=row=>`${row.department}:${row.id}`;
  const dialog=useRef(null),saving=useRef(false);
  const [items,setItems]=useState([]),[selected,setSelected]=useState('');
  const [good,setGood]=useState(''),[rejects,setRejects]=useState('');
  const [busy,setBusy]=useState(false),[loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState('');
  const allowed=new Set(rows.map(row=>`${row.department}:${row.id}`));
  async function read() {
    setLoading(true);setError('');
    try {
      const data=await Promise.all([...new Set(rows.map(row=>row.department))].map(department=>loadData(department)));
      if (data.some(item=>item.offline)) throw new Error('Reconnectez-vous pour relire les quantités bloquées avant de les traiter.');
      const records=data.flatMap(data=>data.records.filter(row=>allowed.has(`${data.department}:${row.id}`)).map(row=>({...row,department:data.department,articleLabel:data.articles.find(article=>article.id===row.article_id)?.name || '',pressLabel:data.presses.find(press=>press.id===row.press_id)?.name || ''})));
      setItems(records);const first=records.find(row=>row.blocked_qty>0);setSelected(first?recordKey(first):'');setGood('');setRejects('');
    } catch(e) {setError(e.message);} finally {setLoading(false);}
  }
  useEffect(()=>{
    const previous=document.activeElement;dialog.current?.showModal();read();
    return ()=>previous?.focus();
  },[]);
  const row=items.find(row=>recordKey(row)===selected),available=Number(row?.blocked_qty || 0);
  const goodNumber=good===''?0:Number(good),rejectNumber=rejects===''?0:Number(rejects);
  const valid=row && [goodNumber,rejectNumber].every(value=>Number.isSafeInteger(value)&&value>=0) && goodNumber+rejectNumber>0 && goodNumber+rejectNumber<=available;
  async function submit(event) {
    event.preventDefault();if(saving.current || !valid) return;
    saving.current=true;setBusy(true);setError('');setNotice('');
    try {
      const {articleLabel,pressLabel,...record}=row;
      const saved=await saveRecord(resolveBlocked(record,goodNumber,rejectNumber),row.department);
      setItems(current=>current.map(item=>recordKey(item)===recordKey(saved)?{...item,...saved}:item));
      setGood('');setRejects('');
      setNotice(`Décision enregistrée sur le relevé du ${dateLabel(saved.date)} : +${num(goodNumber)} conformes, +${num(rejectNumber)} rebuts. Restant bloqué : ${num(saved.blocked_qty)}.`);
      onSaved(saved);
    } catch(e) {setError(e.message);} finally {saving.current=false;setBusy(false);}
  }
  return <dialog ref={dialog} className="comparison-dialog" aria-labelledby="blocked-title" onClose={onClose} onCancel={event=>{if(busy)event.preventDefault();}}>
    <div className="comparison-dialog-header"><div><span className="comparison-index">{label}</span><h2 id="blocked-title">Décision sur les pièces bloquées</h2></div><button type="button" className="comparison-close" aria-label="Fermer" disabled={busy} onClick={()=>dialog.current?.close()}><X size={20}/></button></div>
    <p className="comparison-chart-note">Choisissez le relevé concerné. Les pièces validées sont ajoutées aux conformes, les pièces rejetées aux rebuts de production, sur la date d’origine. La quantité totale produite reste identique.</p>
    {loading?<p role="status">Chargement des relevés…</p>:<>
      {error && <p role="alert" className="error">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      {!items.some(item=>item.blocked_qty>0) && <p>Aucune pièce bloquée restante pour cette sélection.</p>}
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="blocked-resolution-fields">
          <label className="field"><span>Relevé à traiter</span><select aria-label="Relevé à traiter" value={selected} onChange={event=>{setSelected(event.target.value);setGood('');setRejects('');setNotice('');setError('');}}><option value="">Choisir un relevé</option>{items.filter(item=>item.blocked_qty>0 || recordKey(item)===selected).map(item=><option key={recordKey(item)} value={recordKey(item)}>{item.date} · {item.shift} · {item.pressLabel} · {item.articleLabel} · {num(item.blocked_qty)} bloquées</option>)}</select></label>
          {row && <>
            <p><strong>{num(available)} pièces bloquées</strong> · Date de production : {dateLabel(row.date)} · {row.shift}</p>
            <div className="form-grid"><label className="field"><span>À ajouter aux conformes</span><input aria-label="À ajouter aux conformes" type="number" min="0" max={available} step="1" value={good} onChange={event=>setGood(event.target.value)}/></label><label className="field"><span>À ajouter aux rebuts</span><input aria-label="À ajouter aux rebuts" type="number" min="0" max={available} step="1" value={rejects} onChange={event=>setRejects(event.target.value)}/></label></div>
            <p aria-live="polite">Restant bloqué après décision : <strong>{num(available-goodNumber-rejectNumber)}</strong></p>
            {goodNumber+rejectNumber>available && <p role="alert">La quantité traitée dépasse les pièces bloquées disponibles.</p>}
            <button type="submit" className="btn primary" disabled={!valid || busy}>{busy?'Enregistrement…':'Enregistrer la décision'}</button>
          </>}
        </fieldset>
      </form>
      <button type="button" className="btn" disabled={busy} onClick={read}>Actualiser la liste</button>
      {row && blockedDecisions(row.notes).length>0 && <details className="sorting-team-detail"><summary>Décisions enregistrées</summary>{blockedDecisions(row.notes).map((decision,index)=><p key={index}>{decision.line}</p>)}</details>}
    </>}
  </dialog>;
}
