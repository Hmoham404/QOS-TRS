export async function fetchRhPointage(from, to, { signal, details = false } = {}) {
  const response = await fetch(`/api/rh-pointage?${new URLSearchParams({from, to,...(details?{details:'1'}:{})})}`, { signal, cache:'no-store' });
  if (!response.ok) throw new Error('RH unavailable');
  const result = await response.json();
  if (!['ready','partial','empty'].includes(result.status) || result.from !== from || result.to !== to || !Array.isArray(result.coveredDates) || !Array.isArray(result.missingDates) || !(result.hours === null || Number.isFinite(result.hours) && result.hours >= 0)) throw new Error('Invalid RH response');
  if (result.departments != null) {
    if (typeof result.departments !== 'object' || Array.isArray(result.departments)) throw new Error('Invalid RH departments');
    for (const item of Object.values(result.departments)) if (!item || !['ready','partial','empty'].includes(item.status) || !(item.hours===null || Number.isFinite(item.hours) && item.hours>=0) || !Number.isInteger(item.eligibleEmployees) || item.eligibleEmployees<0) throw new Error('Invalid RH department');
  }
  if (details && (!Array.isArray(result.people) || result.people.some(person=>typeof person.id!=='string' || typeof person.name!=='string' || typeof person.department!=='string' || !(person.hours===null || Number.isFinite(person.hours) && person.hours>=0)))) throw new Error('Invalid RH people');
  return result;
}

// RH hours belong to services, never to an inferred equipment allocation.
export function comparisonRhPointage(result,group,activityId='',machine='') {
  if (machine || group.id==='metallization' && activityId) return {hours:null,status:'unallocated'};
  if (!result.departments) return {hours:null,status:result.status==='error'?'error':result.status==='loading'?'loading':'unavailable'};
  const activity=group.activities.find(item=>item.id===activityId);
  const sources=activity?[activity.source]:group.sources;
  const items=sources.map(id=>result.departments[id]).filter(Boolean);
  const available=items.filter(item=>item.hours!=null);
  if (!available.length) return {hours:null,status:'empty'};
  const partial=available.some(item=>item.status==='partial') || items.some(item=>item.hours==null && item.eligibleEmployees>0);
  return {hours:available.reduce((sum,item)=>sum+item.hours,0),status:partial?'partial':'ready'};
}
