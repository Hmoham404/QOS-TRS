import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ReferenceLine } from 'recharts';
import { formatNumber as num, dateLabel, percent } from './domain.js';
import { t } from './i18n.js';
import { hourlyEvolution, hourlyPointStatus, readRejectLimit, rejectLimitKey } from './hourly-evolution.js';
import './department-comparison.css';
import './hourly-evolution.css';

const colors = {good:'#15803d',bad:'#dc2626',neutral:'#64748b'};
export default function HourlyEvolution({record, metric, data, onClose}) {
  const dialog = useRef(null);
  const [limit, setLimit] = useState(() => readRejectLimit(data.department));
  const [limitInput, setLimitInput] = useState(String(limit));
  const production = metric === 'production';
  const points = hourlyEvolution(record);
  const press = data.presses.find(p => p.id === record.press_id);
  const article = data.articles.find(a => a.id === record.article_id);
  const title = t(production ? 'Évolution production' : 'Évolution rebut');
  useEffect(() => {
    const previous = document.activeElement;
    dialog.current?.showModal();
    return () => previous?.focus();
  }, []);
  function changeLimit(value) {
    setLimitInput(value);
    const next = Number(value);
    if (value === '' || !Number.isFinite(next) || next < 0 || next > 100) return;
    setLimit(next);
    try { localStorage.setItem(rejectLimitKey(data.department),String(next)); } catch {}
  }
  function Dot({cx, cy, payload, active = false}) {
    const value = production ? payload.good : payload.rejectRate;
    if (value == null) return <g key={payload.slot}/>;
    const status = hourlyPointStatus(payload, metric, limit);
    return <circle key={payload.slot} cx={cx} cy={cy} r={active ? 8 : 6} fill={colors[status]} stroke="var(--surface)" strokeWidth={2} data-hour={active ? undefined : payload.slot} data-status={status}/>;
  }
  const limitInvalid = limitInput === '' || !Number.isFinite(Number(limitInput)) || Number(limitInput) < 0 || Number(limitInput) > 100;
  return <dialog ref={dialog} className="comparison-dialog hourly-evolution" aria-labelledby="hourly-evolution-title" onClose={onClose}>
    <div className="comparison-dialog-header"><div><span className="comparison-index">{press?.name} · {article?.name}</span><h2 id="hourly-evolution-title">{title}</h2><p>{dateLabel(record.date)} {record.date.slice(0,4)} · {t(record.shift)} · {t('Heure par heure')}</p></div><button type="button" className="comparison-close" aria-label={t('Fermer')} onClick={() => dialog.current?.close()}><X size={20}/></button></div>
    <div className="hourly-evolution-controls">
      <div className="hourly-evolution-legend">{production && <span><i className="plan-key"/>{t('Planning')}</span>}<span><i style={{background:colors.good}}/>{t(production ? 'Planning atteint ou dépassé' : 'Rebut dans la limite')}</span><span><i style={{background:colors.bad}}/>{t(production ? 'Sous le planning' : 'Rebut au-dessus de la limite')}</span></div>
      {!production && <label className="field"><span>{t('Seuil de rebut (%)')}</span><input aria-invalid={limitInvalid} type="number" min="0" max="100" step="any" value={limitInput} onChange={e => changeLimit(e.target.value)}/></label>}
    </div>
    {limitInvalid && !production && <p className="error" role="alert">{t('Renseignez un seuil entre 0 et 100 %.')}</p>}
    <div className="hourly-evolution-chart" role="img" aria-label={title}>
      <ResponsiveContainer width="100%" height="100%"><LineChart data={points} margin={{top:25,right:30,left:5,bottom:20}}>
        <CartesianGrid vertical={false} stroke="var(--chart-grid)"/>
        <XAxis dataKey="label" tick={{fontSize:11,fill:'var(--text-muted)'}} minTickGap={18}/>
        <YAxis width={65} tickFormatter={value => `${num(value)}${production ? '' : ' %'}`} tick={{fontSize:11,fill:'var(--text-muted)'}} domain={production ? [0,'auto'] : [0, max => Math.max(max,limit)]}/>
        <Tooltip content={({active,payload,label}) => {
          const point = payload?.[0]?.payload;
          if (!active || !point) return null;
          return <div className="chart-tooltip"><strong>{label}</strong><div>{t('Conformes')} : {num(point.good)}</div><div>{t('Planifiées')} : {num(point.planned,2)}</div><div>{t('Rebuts')} : {num(point.rejects)}</div><div>{t('% Rebut')} : {point.rejectRate == null ? '—' : `${num(point.rejectRate,1)} %`}</div></div>;
        }}/>
        {production ? <Line name={t('Planning')} dataKey="planned" stroke="#64748b" strokeDasharray="6 5" strokeWidth={2} dot={false} activeDot={false} isAnimationActive={false}/> : <ReferenceLine y={limit} stroke="#b45309" strokeDasharray="6 5" strokeWidth={2} label={{value:`${t('Seuil')} ${num(limit,1)} %`,position:'insideTopRight',fill:'var(--text-secondary)',fontSize:12}} ifOverflow="extendDomain"/>}
        <Line name={title} dataKey={production ? 'good' : 'rejectRate'} stroke="var(--accent, #0d8d83)" strokeWidth={2.5} dot={<Dot/>} activeDot={<Dot active/>} connectNulls={false} isAnimationActive={false}/>
      </LineChart></ResponsiveContainer>
    </div>
    <p className="comparison-chart-note">{t(production ? 'Planning du poste réparti proportionnellement sur les créneaux horaires. Les heures non saisies restent vides.' : 'Rebut horaire = (rebuts démarrage + rebuts production) ÷ quantité totale de l’heure × 100. Sans production, le taux reste non calculable.')}</p>
    {production && points[0]?.planned == null && <p className="comparison-chart-note">{t('Aucun planning renseigné : les points restent neutres.')}</p>}
    <details className="hourly-evolution-points"><summary>{t('Détail des heures')}</summary><ol>{points.map(point => <li key={point.slot} data-hour-detail={point.slot} data-status={hourlyPointStatus(point,metric,limit)}><strong>{point.label}</strong><span>{t('Conformes')} : {num(point.good)}</span><span>{t('Planning')} : {num(point.planned,2)}</span><span>{t('% Rebut')} : {point.rejectRate == null ? '—' : percent(point.rejectRate/100)}</span></li>)}</ol></details>
  </dialog>;
}
