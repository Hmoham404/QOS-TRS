import {isSortingOnly} from './sorting.js';

const decisionPattern=/^\[Déblocage ([^\]]+)\] \+(\d+) conformes ; \+(\d+) rebuts ; (\d+) bloquées restantes\.$/;
export function blockedDecisions(notes='') {
  return String(notes).split('\n').flatMap(line=>{
    const match=decisionPattern.exec(line);
    return match?[{line,at:match[1],good:Number(match[2]),rejects:Number(match[3]),remaining:Number(match[4])}]:[];
  });
}
export function blockedResolutionVersion(row) {
  const decisions=blockedDecisions(row?.notes);
  return decisions.length?`${decisions.length}:${decisions.at(-1).line}`:'';
}
export function operatorBlockedQuantity(record,machine) {
  const version=blockedResolutionVersion(record);
  if (version && machine.blocked_resolution_version!==version) return record.blocked_qty ?? null;
  return machine.blocked_qty!==undefined?machine.blocked_qty:record.blocked_qty ?? null;
}
export function resolveBlocked(row,good,rejects,at=new Date().toISOString()) {
  if (isSortingOnly(row)) throw new Error('Choisissez un relevé de production.');
  const blocked=Number(row.blocked_qty || 0);
  if (![good,rejects,blocked].every(value=>Number.isSafeInteger(value) && value>=0) || good+rejects<=0) throw new Error('Saisissez des quantités entières positives ou nulles, avec au moins une pièce traitée.');
  if (good+rejects>blocked) throw new Error('La quantité traitée dépasse les pièces bloquées disponibles.');
  const remaining=blocked-good-rejects;
  const line=`[Déblocage ${at}] +${good} conformes ; +${rejects} rebuts ; ${remaining} bloquées restantes.`;
  const notes=[row.notes,line].filter(Boolean).join('\n');
  if (notes.length>4000) throw new Error('Le commentaire du relevé est trop long pour conserver la décision. Raccourcissez-le depuis l’historique avant de réessayer.');
  return {...row,good_qty:Number(row.good_qty || 0)+good,production_rejects:Number(row.production_rejects || 0)+rejects,blocked_qty:remaining,notes};
}
