import { t } from './i18n.js';
import { formatNumber as num, percent } from './domain.js';
import { departmentConfig } from './departments.js';

const escape = value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const label = value=>escape(t(value));
const department = id=>id==='other'?t('Autres ateliers'):t(departmentConfig(id).name==='Sérigraphie'?'Décoration':departmentConfig(id).name);

function chartSvg(items,title) {
  if (!items.length) return '';
  const max = Math.max(...items.map(item=>item.quantity));
  const step=610/items.length;
  const points = items.map((item,i)=>`${55+(i+.5)*step},${230-item.cumulative*215}`).join(' ');
  const dots = items.map((item,i)=>`<circle cx="${55+(i+.5)*step}" cy="${230-item.cumulative*215}" r="3" fill="#4275c4"/>`).join('');
  const bars = items.map((item,i)=>{
    const x=55+(i+.5)*step, y=230-item.quantity/max*215;
    return `<rect x="${x-step*.3}" y="${y}" width="${step*.6}" height="${230-y}" fill="#0d8d83"/><text x="${x}" y="${Math.max(10,y-5)}" text-anchor="middle" font-size="10">${escape(num(item.quantity))}</text><text transform="translate(${x},245) rotate(35)" font-size="9">${escape(item.type.length>18?item.type.slice(0,17)+'…':item.type)}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 335" role="img" aria-label="${escape(title)}" style="width:100%;height:auto;break-inside:avoid"><title>${escape(title)}</title><line x1="55" x2="665" y1="230" y2="230" stroke="#ccd8df"/><line x1="55" x2="665" y1="58" y2="58" stroke="#8c9aa4" stroke-dasharray="4 4"/>${bars}<polyline points="${points}" fill="none" stroke="#4275c4" stroke-width="2"/>${dots}${[0,.5,1].map(value=>`<text x="675" y="${234-value*215}" font-size="10">${value*100}%</text>`).join('')}<text x="55" y="325" font-size="10">${label('Quantité de défauts')} · ${label('Cumul (%)')} · 80 %</text></svg>`;
}

export function qualityPrintHtml(quality) {
  if (!quality) return '';
  let body='';
  if (!['ready','empty'].includes(quality.status)) body=`<p>${label(quality.status==='error'?'Données qualité indisponibles. Réessayez avec Actualiser.':'Chargement des défauts qualité…')}</p>`;
  else {
    const {summary,filters}=quality;
    if (quality.status==='empty') body+=`<p>${label('Aucune saisie qualité pour cette période.')}</p>`;
    const names = [filters.department?department(filters.department):t('Tous les ateliers'),filters.type?summary.items.find(item=>item.key===filters.type)?.type || filters.type:'',filters.machine,filters.article].filter(Boolean);
    body+=`<p>${names.map(escape).join(' · ')}</p>`;
    if (summary.reviewCount) body+=`<p>${escape(t('{0} saisie(s) qualité à vérifier : détail des défauts incomplet ou différent du rebut déclaré.',[num(summary.reviewCount)]))}</p>`;
    const blocks=[{...summary,id:'total'},...(!filters.department?summary.departments.filter(item=>item.id!=='other' || item.count):[])];
    for (const block of blocks) {
      const title = block.id==='total'?(filters.department?department(filters.department):t('Tous les ateliers')):department(block.id);
      body+=`<div class="quality-print-block"><h3 style="break-after:avoid">${escape(title)} · ${escape(block.count?num(block.total):'—')} ${label('défauts')}</h3>`;
      if (!block.items.length) body+=`<p>${label('Aucun défaut déclaré pour cette sélection.')}</p>`;
      else body+=`${chartSvg(block.items,title)}<table class="quality-print-table"><caption>${label('Détail des défauts')} · ${escape(title)}</caption><thead><tr><th>${label('Type de défaut')}</th><th>${label('Quantité')}</th><th>%</th><th>${label('Cumul (%)')}</th></tr></thead><tbody>${block.items.map(item=>`<tr><th scope="row">${escape(item.type)}</th><td>${escape(num(item.quantity))}</td><td>${escape(percent(item.share))}</td><td>${escape(percent(item.cumulative))}</td></tr>`).join('')}</tbody></table>`;
      body+='</div>';
    }
  }
  return `<section class="quality-print" style="break-before:page"><h2>${label('Pareto des défauts')}</h2><p>${label('Source : site qualité · Défauts des opérations de production.')}</p>${body}<p>${label('Les défauts qualité ne sont pas additionnés aux rebuts de production et ne modifient pas l’OEE ou le DLE.')}</p></section>`;
}
