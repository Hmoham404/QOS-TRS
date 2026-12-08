import { QUALITY_SOURCE } from './quality-source.js';
import { reportPeriod } from '../src/report-period.js';

const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
const departments = {injection:'injection',metallisation:'metallization',metallization:'metallization',assemblage:'assembly',assembly:'assembly',serigraphie:'screen-printing',decoration:'screen-printing',soudure:'welding',welding:'welding'};
const quantity = value => {
  if (value == null || String(value).trim() === '') return null;
  const n = Number(String(value).replace(/\s/g,'').replace(',','.'));
  return Number.isSafeInteger(n) && n >= 0 ? n : null;
};
export function validateQualityPeriod(from,to) {
  reportPeriod('day',from); reportPeriod('day',to);
  if (to < from || Date.parse(to)-Date.parse(from)>365*86400000) throw new Error('Invalid period');
}

export function normalizeQualityRecords(rows,from,to) {
  validateQualityPeriod(from,to);
  const records = [], seen = new Set();
  for (const row of rows) {
    if (!row.id || seen.has(String(row.id)) || !/^\d{4}-\d{2}-\d{2}$/.test(row.production_date || '') || row.production_date < from || row.production_date > to) continue;
    seen.add(String(row.id));
    let breakdown = row.defect_breakdown;
    if (!Array.isArray(breakdown) || !breakdown.length) {
      try { breakdown = JSON.parse(String(row.note || '').match(/^REPARTITION_DEFAUTS:\s*(.*)$/m)?.[1] || 'null'); } catch { breakdown = null; }
    }
    const scrap = quantity(row.scrap_qty);
    if (!Array.isArray(breakdown) || !breakdown.length) breakdown = scrap > 0 ? [{type:row.defect_type,qty:scrap}] : [];
    const byType = new Map();
    let review = scrap == null;
    for (const item of breakdown) {
      const qty = quantity(item?.qty);
      if (qty == null) { review = true; continue; }
      if (!qty) continue;
      const type = String(item.type || '').trim().replace(/\s+/g,' ') || 'Défaut non renseigné';
      if (!String(item.type ?? '').trim()) review = true;
      const key = normalize(type);
      const old = byType.get(key);
      byType.set(key,{type:old?.type || type,quantity:(old?.quantity || 0)+qty});
    }
    const detailed = [...byType.values()].reduce((sum,item)=>sum+item.quantity,0);
    if (scrap != null && detailed < scrap) {
      const key = normalize('Défaut non renseigné'), old = byType.get(key);
      byType.set(key,{type:'Défaut non renseigné',quantity:(old?.quantity || 0)+scrap-detailed});
      review = true;
    }
    if (scrap != null && detailed > scrap) review = true;
    const department = departments[normalize(row.department)] || 'other';
    if (department === 'other') review = true;
    records.push({id:String(row.id),date:row.production_date,department,
      machine:String(row.machine_code || ''),article:String(row.article_reference || String(row.note || '').match(/^REF_ARTICLE:[ \t]*(.*)$/m)?.[1]?.trim() || row.product_reference || ''),
      workOrder:String(row.work_order || ''),scrap,defects:[...byType.values()],review});
  }
  return {status:records.length?'ready':'empty',from,to,records,reviewCount:records.filter(row=>row.review).length};
}

export async function loadQualityDefects(from,to,{fetchImpl=fetch}={}) {
  validateQualityPeriod(from,to);
  const base = process.env.QUALITY_SUPABASE_URL || QUALITY_SOURCE.url;
  const key = process.env.QUALITY_SUPABASE_PUBLISHABLE_KEY || QUALITY_SOURCE.key;
  const fields = ['id','production_date','department','machine_code','product_reference','work_order','scrap_qty','defect_type','defect_breakdown','note'];
  let rows = [];
  for (let offset=0;;offset+=500) {
    if (offset>=100000) throw new Error('Quality data too large');
    const params = new URLSearchParams({select:fields.join(','),and:`(production_date.gte.${from},production_date.lte.${to})`,order:'production_date.asc,id.asc'});
    const response = await fetchImpl(`${base}/rest/v1/production_entries?${params}`,{headers:{apikey:key,Range:`${offset}-${offset+499}`},signal:AbortSignal.timeout(20000),cache:'no-store'});
    const data = await response.json();
    if (!response.ok) {
      if (offset === 0 && ['42703','PGRST204'].includes(data.code) && /defect_breakdown/.test(data.message || '') && fields.includes('defect_breakdown')) {
        fields.splice(fields.indexOf('defect_breakdown'),1); offset=-500; continue;
      }
      throw new Error(`Quality unavailable (${response.status})`);
    }
    if (!Array.isArray(data)) throw new Error('Invalid quality response');
    rows.push(...data);
    if (data.length<500) break;
  }
  return {...normalizeQualityRecords(rows,from,to),fetchedAt:new Date().toISOString()};
}
