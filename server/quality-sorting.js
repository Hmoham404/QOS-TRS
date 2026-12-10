import { QUALITY_SOURCE } from './quality-source.js';
import { validateQualityPeriod } from './quality-defects.js';

const departments = {injection:'injection',assemblage:'assembly',assembly:'assembly',soudure:'welding',welding:'welding',metallisation:'metallization',metallization:'metallization',decoration:'screen-printing',serigraphie:'screen-printing'};
const number = value => value == null || String(value).trim() === '' ? null : Number(String(value).replace(',','.'));
export function normalizeSorting(rows,from,to) {
  validateQualityPeriod(from,to);
  const seen=new Set(), records=[];
  for (const row of rows) {
    if (!row.id || seen.has(String(row.id)) || !/^\d{4}-\d{2}-\d{2}$/.test(row.sorting_date || '') || row.sorting_date<from || row.sorting_date>to) continue;
    seen.add(String(row.id));
    const key=String(row.department || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
    const hours=number(row.hours), operators=number(row.headcount), good=number(row.good_qty), rejects=number(row.scrap_qty);
    const validHours=Number.isFinite(hours) && hours>=0;
    const validOperators=Number.isSafeInteger(operators) && operators>=0;
    const validQty=value=>Number.isSafeInteger(value) && value>=0;
    records.push({id:String(row.id),date:row.sorting_date,department:departments[key] || 'other',client:String(row.client_name || ''),article:String(row.product_reference || ''),
      hours:validHours?hours:null,operators:validOperators?operators:null,personHours:validHours&&validOperators?hours*operators:null,good:validQty(good)?good:null,rejects:validQty(rejects)?rejects:null,
      review:!validHours || !validOperators || !validQty(good) || !validQty(rejects) || !departments[key]});
  }
  return {from,to,status:records.length?'ready':'empty',records};
}
export async function loadQualitySorting(from,to,{fetchImpl=fetch}={}) {
  validateQualityPeriod(from,to);
  const base=process.env.QUALITY_SUPABASE_URL || QUALITY_SOURCE.url, key=process.env.QUALITY_SUPABASE_PUBLISHABLE_KEY || QUALITY_SOURCE.key;
  const rows=[];
  for (let offset=0;;offset+=500) {
    if (offset>=100000) throw new Error('Sorting data too large');
    const params=new URLSearchParams({select:'id,sorting_date,department,client_name,product_reference,hours,headcount,good_qty,scrap_qty',and:`(sorting_date.gte.${from},sorting_date.lte.${to})`,order:'sorting_date.asc,id.asc'});
    const response=await fetchImpl(`${base}/rest/v1/sorting_hours?${params}`,{headers:{apikey:key,Range:`${offset}-${offset+499}`},signal:AbortSignal.timeout(20000),cache:'no-store'});
    if (!response.ok) throw new Error(`Sorting unavailable (${response.status})`);
    const page=await response.json();
    if (!Array.isArray(page)) throw new Error('Invalid sorting response');
    rows.push(...page);
    if (page.length<500) break;
  }
  return {...normalizeSorting(rows,from,to),fetchedAt:new Date().toISOString()};
}
