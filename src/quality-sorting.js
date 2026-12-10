export function sortingSummary(records,department='') {
  const rows=records.filter(row=>!department || row.department===department);
  const sum=key=>rows.length && rows.every(row=>row[key]!=null) ? rows.reduce((total,row)=>total+row[key],0) : null;
  return {rows,count:rows.length,hours:sum('hours'),personHours:sum('personHours'),operators:sum('operators'),good:sum('good'),rejects:sum('rejects'),review:rows.some(row=>row.review)};
}
export async function fetchQualitySorting(from,to,{signal}={}) {
  const response=await fetch(`/api/quality-sorting?${new URLSearchParams({from,to})}`,{signal,cache:'no-store'});
  if (!response.ok) throw new Error('Sorting unavailable');
  const data=await response.json();
  if (!['ready','empty'].includes(data.status) || data.from!==from || data.to!==to || !Array.isArray(data.records)) throw new Error('Invalid sorting response');
  for (const row of data.records) {
    if (typeof row.id!=='string' || typeof row.date!=='string' || row.date<from || row.date>to || !['injection','welding','assembly','metallization','screen-printing','other'].includes(row.department)) throw new Error('Invalid sorting record');
    for (const key of ['hours','personHours','operators','good','rejects']) if (row[key]!==null && (!Number.isFinite(row[key]) || row[key]<0)) throw new Error('Invalid sorting totals');
  }
  return data;
}
