import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { t } from './i18n.js';
import { formatNumber as num } from './domain.js';
import { sortingLaborTotals } from './sorting.js';
import './sorting-labor.css';

export default function SortingLabor({ value, onChange, disabled = false }) {
  const grouped = Array.isArray(value.sorting_labor);
  const groups = grouped ? value.sorting_labor : [];
  function update(next) {
    onChange({...value, sorting_labor: next, ...sortingLaborTotals(next)});
  }
  const fieldClass = 'field op-field';
  return <fieldset className="sorting-labor" disabled={disabled}>
    <legend>{t('Équipe de tri')}</legend>
    {!grouped ? <>
      <div className="sorting-labor-row">
        <label className={fieldClass}><span>{t('Heures de tri')}</span><input type="number" name="sorting_hours" min="0" step="any" value={value.sorting_hours ?? ''} onChange={e => onChange({...value, sorting_hours:e.target.value === '' ? '' : Number(e.target.value)})}/></label>
        <label className={fieldClass}><span>{t('Nombre MOD')}</span><input type="number" name="sorting_operators" min="1" step="1" value={value.sorting_operators ?? ''} onChange={e => onChange({...value, sorting_operators:e.target.value === '' ? '' : Number(e.target.value)})}/></label>
      </div>
      <button type="button" className="btn op-btn" onClick={() => update([{operators:value.sorting_operators > 0 ? value.sorting_operators : '', hours:''}])}><Plus size={16}/>{t('Détailler par groupe')}</button>
    </> : <>
      {groups.map((g, i) => <div className="sorting-labor-row" key={i}>
        <label className={fieldClass}><span>{t('Nombre d’opérateurs')} · {i + 1}</span><input type="number" min="1" max="100000" step="1" required value={g.operators} onChange={e => update(groups.map((x,j) => j === i ? {...x, operators:e.target.value === '' ? '' : Number(e.target.value)} : x))}/></label>
        <label className={fieldClass}><span>{t('Durée par opérateur (h)')} · {i + 1}</span><input type="number" inputMode="decimal" min="0.000001" max="24" step="any" required value={g.hours} onChange={e => update(groups.map((x,j) => j === i ? {...x, hours:e.target.value === '' ? '' : Number(e.target.value)} : x))}/></label>
        <span className="sorting-labor-subtotal">{num((Number(g.operators) || 0) * (Number(g.hours) || 0), 2)} {t('h')}</span>
        <button type="button" className="icon-button op-icon" aria-label={`${t('Supprimer le groupe')} ${i + 1}`} disabled={groups.length === 1} onClick={() => update(groups.filter((_,j) => j !== i))}><Trash2 size={17}/></button>
      </div>)}
      <button type="button" className="btn op-btn" disabled={groups.length >= 100} onClick={() => update([...groups,{operators:'',hours:''}])}><Plus size={16}/>{t('Ajouter un groupe')}</button>
      <div className="sorting-labor-total" role="status">
        <span>{t('Heures de tri')}<strong>{num(value.sorting_hours,2)} {t('h')}</strong></span>
        <span>{t('Nombre MOD')}<strong>{num(value.sorting_operators)}</strong></span>
      </div>
      <p className="field-help">{groups.map(g => `${num(Number(g.operators) || 0)} × ${num(Number(g.hours) || 0,2)} h`).join(' + ')} = {num(value.sorting_hours,2)} {t('h')}</p>
    </>}
  </fieldset>;
}
