export const QUALITY_DEPARTMENTS = ['injection','welding','metallization','assembly','screen-printing','other'];
export const defectKey = type => String(type).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
export const emptyQualityFilters = () => ({department:'',type:'',machine:'',article:''});
export function matchingQualityRecords(records,filters={}) {
  return records.filter(row=>(!filters.department || row.department===filters.department) && (!filters.machine || row.machine===filters.machine) && (!filters.article || row.article===filters.article) && (!filters.type || row.defects.some(item=>defectKey(item.type)===filters.type)));
}

export function qualityPareto(records,filters={}) {
  const matching = matchingQualityRecords(records,filters);
  const groups = new Map();
  for (const row of matching) for (const item of row.defects) {
    const key = defectKey(item.type);
    if (filters.type && key !== filters.type) continue;
    const previous = groups.get(key);
    groups.set(key,{key,type:previous?.type || item.type,quantity:(previous?.quantity || 0)+item.quantity});
  }
  const items = [...groups.values()].sort((a,b)=>b.quantity-a.quantity || a.type.localeCompare(b.type));
  const total = items.reduce((sum,item)=>sum+item.quantity,0);
  let cumulative=0;
  return {total,count:matching.length,reviewCount:matching.filter(row=>row.review).length,items:items.map(item=>{cumulative+=item.quantity;return {...item,share:total?item.quantity/total:0,cumulative:total?cumulative/total:0};})};
}
export function qualityReport(records,filters={}) {
  return {...qualityPareto(records,filters),departments:QUALITY_DEPARTMENTS.filter(id=>!filters.department || filters.department===id).map(id=>({id,...qualityPareto(records,{...filters,department:id})}))};
}
export async function fetchQualityDefects(from,to,{signal}={}) {
  const response = await fetch(`/api/quality-defects?${new URLSearchParams({from,to})}`,{signal,cache:'no-store'});
  if (!response.ok) throw new Error('Quality unavailable');
  const data = await response.json();
  if (!['ready','empty'].includes(data.status) || data.from!==from || data.to!==to || !Array.isArray(data.records) || !Number.isInteger(data.reviewCount)) throw new Error('Invalid quality response');
  for (const row of data.records) if (!QUALITY_DEPARTMENTS.includes(row.department) || typeof row.date!=='string' || row.date<from || row.date>to || !Array.isArray(row.defects) || row.defects.some(item=>typeof item.type!=='string' || !Number.isSafeInteger(item.quantity) || item.quantity<=0)) throw new Error('Invalid quality record');
  return data;
}
