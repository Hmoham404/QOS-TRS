import { loadQualitySorting } from '../server/quality-sorting.js';
import { validateQualityPeriod } from '../server/quality-defects.js';
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  if (req.method!=='GET') {res.statusCode=405;res.setHeader('Allow','GET');res.end(JSON.stringify({error:'Method not allowed'}));return;}
  const url=new URL(req.url,'http://localhost'),from=url.searchParams.get('from'),to=url.searchParams.get('to');
  try {validateQualityPeriod(from,to);} catch {res.statusCode=400;res.end(JSON.stringify({error:'Invalid period'}));return;}
  try {res.end(JSON.stringify(await loadQualitySorting(from,to)));}
  catch {res.statusCode=503;res.end(JSON.stringify({error:'Tri qualité indisponible. Réessayez avec Actualiser.'}));}
}
