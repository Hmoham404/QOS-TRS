import React, { useEffect, useRef, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { dailyTrend, metricBreakdown } from './trend-detail.js';
import { formatNumber as num, percent } from './domain.js';
import { getLocale, t } from './i18n.js';

const dayLabel = date => new Date(date + 'T12:00:00Z').toLocaleDateString(getLocale(), { day: 'numeric', month: 'short', timeZone: 'UTC' });

export default function TrendDetail({ rows, point, metric, label, periodLabel }) {
  const section = useRef(null);
  const [day, setDay] = useState(null);
  useEffect(() => { setDay(null); section.current?.scrollIntoView({ block: 'nearest' }); }, [point.key]);
  const days = dailyTrend(rows, metric, point);
  const period = day || point;
  const detail = metricBreakdown(rows, metric, period);
  const select = candidate => { if (candidate?.value != null) setDay(candidate); };
  return <section ref={section} className="trend-detail" aria-label={t('Détail du calcul')} data-period={period.key}>
    <div className="trend-detail-heading"><div><span className="comparison-index">{day ? dayLabel(day.start) : periodLabel}</span><h3>{t(point.group === 'day' ? 'Détail du calcul' : 'Jour par jour')} · {t(label)}</h3></div><strong className="trend-detail-value">{percent(detail.value)}</strong></div>
    {point.group !== 'day' && <>
      <p className="comparison-chart-note">{t('Sélectionnez un jour pour voir le calcul.')}</p>
      <div className="trend-daily-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={days} margin={{ top: 18, right: 15, left: 0, bottom: 5 }}><CartesianGrid vertical={false} stroke="var(--chart-grid)"/><XAxis dataKey="start" tickFormatter={dayLabel} tick={{ fontSize: 11, fill: 'var(--text-muted)' }}/><YAxis width={55} tickFormatter={value => `${num(value)}%`} tick={{ fontSize: 11, fill: 'var(--text-muted)' }}/><Tooltip labelFormatter={dayLabel} formatter={value => [`${num(value, 1)} %`, t(label)]}/><Area dataKey="value" stroke="#0d8d83" fill="#0d8d8320" isAnimationActive={false} connectNulls={false} dot={({ cx, cy, payload }) => payload.value == null ? <g key={payload.key}/> : <circle key={payload.key} cx={cx} cy={cy} r={6} fill="#0d8d83" stroke="var(--surface)" strokeWidth={2} className="availability-point" onClick={() => select(payload)}/>} activeDot={({ cx, cy, payload }) => <circle cx={cx} cy={cy} r={8} fill="#0d8d83" className="availability-point" onClick={() => select(payload)}/>}/></AreaChart></ResponsiveContainer></div>
      <div className="trend-days" role="group" aria-label={t('Jour par jour')}>{days.map(item => <button type="button" key={item.key} data-day={item.start} disabled={item.value == null} aria-pressed={day?.key === item.key} onClick={() => select(item)}><span>{dayLabel(item.start)}</span><strong>{item.value == null ? '—' : `${num(item.value, 1)} %`}</strong></button>)}</div>
      {day && <button type="button" className="btn" onClick={() => setDay(null)}>{t('Toute la période')}</button>}
    </>}
    <div className="trend-formula" aria-label={t('Détail du calcul')}><span>{t(detail.numeratorLabel)} <b>{num(detail.numerator, 2)}</b></span><span aria-hidden="true">÷</span><span>{t(detail.denominatorLabel)} <b>{num(detail.denominator, 2)}</b></span><span>× 100 = <b>{percent(detail.value)}</b></span></div>
    <p className="comparison-chart-note">{t('Le taux est calculé sur les totaux, pas sur la moyenne des pourcentages. Les temps théoriques utilisent le cycle et le standard conservés dans chaque relevé.')}</p>
  </section>;
}
