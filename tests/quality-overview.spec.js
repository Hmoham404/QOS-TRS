import { test, expect } from '@playwright/test';
import { normalizeQualityRecords } from '../server/quality-defects.js';

const entries=[
  {id:'1',production_date:'2026-12-07',department:'Injection',machine_code:'D140.1',product_reference:'KIKO',scrap_qty:28,defect_breakdown:Array.from({length:7},(_,index)=>({type:`Défaut ${index+1}`,qty:index+1}))},
  {id:'2',production_date:'2026-12-07',department:'Assemblage',machine_code:'Ligne A',product_reference:'KIKO',scrap_qty:20,defect_breakdown:[{type:'Point blanc',qty:20}]},
];

test('Comparaison : un graphique compact présente les cinq départements et ouvre tous les défauts au clic',async({page})=>{
  test.setTimeout(90000);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.route('**/api/quality-defects?**',route=>{
    const q=new URL(route.request().url()).searchParams;
    return route.fulfill({json:normalizeQualityRecords(entries,q.get('from'),q.get('to'))});
  });
  await page.goto('/');
  await page.locator('.brand').click();
  const overview=page.getByRole('region',{name:'Défauts par département',exact:true});
  await expect(overview.locator('[data-quality-bar]')).toHaveCount(5);
  await expect(overview.locator('.quality-overview-actions strong')).toHaveText('48 défauts');
  await expect(overview.locator('.quality-overview-departments button')).toHaveCount(5);
  expect(await overview.evaluate(el=>el.getBoundingClientRect().height)).toBeLessThan(280);
  await page.getByRole('button',{name:'Mode réunion',exact:true}).click();
  await expect(overview).toBeVisible();
  await overview.locator('[data-quality-bar="injection"]').click();
  const dialog=page.getByRole('dialog');
  await expect(dialog.getByRole('heading',{name:'Pareto des défauts · Injection',exact:true})).toBeVisible();
  await expect(dialog.locator('.quality-pareto-block tbody tr')).toHaveCount(7);
  await expect(dialog.locator('.quality-pareto-block header strong')).toHaveText('28 défauts');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(page.locator('.app')).toHaveClass(/meeting/);
  const welding=overview.locator('[data-quality-summary-department="welding"]');
  await welding.focus();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('heading',{name:'Pareto des défauts · Soudure',exact:true})).toBeVisible();
  await expect(dialog).toContainText('Aucun défaut déclaré pour cette sélection.');
  await dialog.getByRole('button',{name:'Fermer',exact:true}).click();
  await expect(welding).toBeFocused();
  await overview.screenshot({path:'.runtime/quality-overview-desktop.png'});
  await page.setViewportSize({width:390,height:844});
  expect(await overview.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await overview.screenshot({path:'.runtime/quality-overview-mobile.png'});
  await page.getByLabel('Date analysée').fill('2026-12-08');
  await expect(overview).toContainText('Aucune saisie qualité pour cette période.');
  await expect(overview.locator('.quality-overview-actions strong')).toHaveText('— défauts');
  await page.route('**/api/quality-defects?**',route=>route.fulfill({status:503,json:{error:'Unavailable'}}));
  await overview.getByRole('button',{name:'Actualiser les défauts',exact:true}).click();
  await expect(overview.getByRole('alert')).toContainText('indisponibles');
  await expect(overview.locator('[data-quality-bar]')).toHaveCount(0);
  expect(errors).toEqual([]);
});
