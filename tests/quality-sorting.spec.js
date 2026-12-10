import { test, expect } from '@playwright/test';
import { departmentSeed } from '../src/departments.js';
import { extraLossDefaults } from '../src/losses.js';
import { mockEmptyQuality } from './mock-quality.js';

test('Tri importé : dates, département, actualisation, absence de double comptage et erreurs',async({page})=>{
  await mockEmptyQuality(page);
  const calls=[];let unavailable=false;
  await page.route('**/api/quality-sorting?**',async route=>{
    const url=new URL(route.request().url());calls.push(url.searchParams.get('from'));
    if (unavailable) return route.fulfill({status:503,json:{error:'Unavailable'}});
    const from=url.searchParams.get('from'),to=url.searchParams.get('to');
    const records=[{id:'1',date:from,department:'assembly',client:'Client A',article:'A',hours:8,operators:6,personHours:48,good:1000,rejects:50,review:false},{id:'2',date:from,department:'screen-printing',client:'Client B',article:'B',hours:2,operators:3,personHours:6,good:200,rejects:10,review:false}];
    await route.fulfill({json:{from,to,status:'ready',records}});
  });
  const data=departmentSeed('assembly');data.records=[{id:'local',date:'2026-12-09',department:'assembly',sorting_hours:999,sorting_operators:1,sorting_good_qty:99999}];
  await page.addInitScript(data=>localStorage.setItem('qos-assembly-v1',JSON.stringify(data)),data);
  await page.goto('/');await page.locator('.brand').click();
  await page.getByLabel('Date analysée').fill('2026-12-09');
  const card=page.getByRole('article',{name:'Tri du tableau de bord qualité'});
  await expect(card.locator('.comparison-metrics strong')).toHaveText(['54,00 h','6,75','1 200','60']);
  await expect(page.locator('.comparison-sorting dd')).toHaveText('54,00 h');
  await card.getByLabel('Atelier du tri').selectOption('screen-printing');
  await expect(card.locator('.comparison-metrics strong')).toHaveText(['6,00 h','0,75','200','10']);
  await card.getByText('Détail des équipes de tri',{exact:true}).click();
  await expect(card).toContainText('Client B');await expect(card).not.toContainText('Client A');
  await page.getByLabel('Date analysée').fill('2026-12-08');
  await expect.poll(()=>calls.at(-1)).toBe('2026-12-08');
  unavailable=true;await card.getByLabel('Actualiser le tri qualité').click();
  await expect(card.getByRole('alert')).toContainText('indisponible');
  await expect(page.locator('.comparison-sorting dd')).toHaveText('—');
  unavailable=false;await card.getByLabel('Actualiser le tri qualité').click();
  await expect(card.locator('.comparison-metrics strong').first()).toHaveText('6,00 h');
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('Décoration : un ancien relevé reçoit trois machines depuis l’historique et garde son standard MOD',async({page})=>{
  const data=departmentSeed('screen-printing');
  data.records=[{id:crypto.randomUUID(),department:'screen-printing',date:'2026-12-09',shift:'Matin',press_id:data.presses[0].id,article_id:data.articles[0].id,opening_min:480,planned_min:0,...extraLossDefaults(),breakdown_min:0,startup_min:0,changeover_min:0,good_qty:12000,startup_rejects:0,production_rejects:0,cycle_seconds:5,standard_seconds:7.5,labor_hours:24,notes:'Historique machines',source:'web'}];
  await page.addInitScript(data=>{if(!localStorage.getItem('machines-test')){localStorage.setItem('qos-department','screen-printing');localStorage.setItem('qos-screen-printing-v1',JSON.stringify(data));localStorage.setItem('machines-test','1');}},data);
  await page.goto('/');await page.getByRole('navigation').getByRole('button',{name:'Historique des relevés',exact:true}).click();
  await page.getByRole('button',{name:'Modifier',exact:true}).click();
  const count=page.getByLabel('Nombre de machines affectées');
  await expect(count).toHaveValue('');await count.fill('3');
  await expect(page.locator('.summary-trs')).toHaveText('69,4 %');
  await page.getByRole('button',{name:'Enregistrer les modifications',exact:true}).click();
  await expect(page.getByRole('status').filter({hasText:'Relevé enregistré'})).toBeVisible();
  await expect(page.locator('tbody tr')).toContainText('3 machine(s)');
  await expect(page.locator('tbody tr')).toContainText('69,4 %');
  await page.reload();await page.getByRole('navigation').getByRole('button',{name:'Historique des relevés',exact:true}).click();
  await page.getByRole('button',{name:'Modifier',exact:true}).click();
  await expect(count).toHaveValue('3');
  const row=await page.evaluate(()=>JSON.parse(localStorage.getItem('qos-screen-printing-v1')).records[0]);
  expect(row.standard_seconds).toBe(7.5);expect(row.labor_hours).toBe(24);
  await page.screenshot({path:'.runtime/decoration-machines.png',fullPage:true});
});
