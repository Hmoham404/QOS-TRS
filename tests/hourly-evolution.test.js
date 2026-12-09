import test from 'node:test';
import assert from 'node:assert/strict';
import { hourlyEvolution, hourlyPointStatus, readRejectLimit } from '../src/hourly-evolution.js';

test('Courbes horaires : planning explicite, heures absentes, demi-heure et passage de minuit', () => {
  const row = {shift:'Nuit',shift_start:'22:00',shift_duration_min:150,planned_qty:250,hourly_log:[
    {slot:0,good_qty:90,startup_rejects:5,production_rejects:5},
    {slot:2,good_qty:60,startup_rejects:0,production_rejects:0},
  ]};
  const points = hourlyEvolution(row);
  assert.deepEqual(points.map(p=>p.planned),[100,100,50]);
  assert.equal(points[2].label,'00:00–00:30');
  assert.equal(points[0].rejectRate,10);
  assert.equal(points[1].good,null);
  assert.equal(points[1].rejectRate,null);
  assert.equal(hourlyPointStatus(points[0],'production'),'bad');
  assert.equal(hourlyPointStatus(points[2],'production'),'good');
  assert.equal(hourlyPointStatus(points[0],'rejects',7),'bad');
  assert.equal(hourlyPointStatus(points[0],'rejects',10),'good');
  assert.equal(hourlyPointStatus(points[1],'production'),'neutral');
});
test('Sans planning ni production : aucun faux zéro ni comparaison inventée ; seuil par défaut 7 %', () => {
  const row = {shift_duration_min:60,hourly_log:[{slot:0,good_qty:0,startup_rejects:0,production_rejects:0}]};
  for (const planned_qty of [null,undefined,'']) {
    const point = hourlyEvolution({...row,planned_qty})[0];
    assert.equal(point.planned,null); assert.equal(point.rejectRate,null);
    assert.equal(hourlyPointStatus(point,'production'),'neutral');
  }
  assert.equal(hourlyEvolution({...row,planned_qty:0})[0].planned,0);
  for (const stored of [null,'','incorrect','-1','101']) assert.equal(readRejectLimit('assembly',{getItem:()=>stored}),7);
  assert.equal(readRejectLimit('assembly',{getItem:()=> '5.5'}),5.5);
  assert.equal(readRejectLimit('assembly',{getItem:()=> '0'}),0);
  assert.equal(readRejectLimit('assembly',{getItem:()=>{throw Error();}}),7);
});
