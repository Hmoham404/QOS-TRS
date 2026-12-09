import { test, expect } from '@playwright/test';
import { departmentSeed } from '../src/departments.js';
import { applyHourly, emptyHour, newShiftRecord } from '../src/hourly.js';

test('Cercles des seuls relevés horaires : planning, couleurs, seuil de rebut et reprise sur mobile', async ({page}) => {
  test.setTimeout(90000);
  const errors=[]; page.on('pageerror',error=>errors.push(error.message));
  const data=departmentSeed('assembly');
  const record=applyHourly(newShiftRecord({data,department:'assembly',scope:'test',date:'2026-12-09',shift:'Matin',press_id:data.presses[0].id,article_id:data.articles[0].id,operator_count:2,planned_qty:800,storage:{getItem:()=>null}}),[
    {...emptyHour(0),good_qty:90,production_rejects:10},
    {...emptyHour(1),good_qty:110,production_rejects:0},
    {...emptyHour(3),good_qty:0,production_rejects:0},
  ]);
  record.shift_duration_min=480;
  data.records=[record,{...record,id:crypto.randomUUID(),date:'2026-12-08',hourly_log:[]}];
  await page.addInitScript(seed=>{
    if(!localStorage.getItem('hourly-evolution-test')) {
      localStorage.setItem('qos-assembly-v1',JSON.stringify(seed));
      localStorage.setItem('qos-department','assembly');
      localStorage.setItem('hourly-evolution-test','1');
    }
  },data);
  await page.goto('/',{waitUntil:'domcontentloaded'});
  await page.getByRole('navigation').getByRole('button',{name:'Historique des relevés',exact:true}).click();
  await expect(page.locator('.hourly-badge')).toHaveCount(1);
  await expect(page.locator('.history-trend-button')).toHaveCount(2);
  const production=page.getByRole('button',{name:/^Évolution production/});
  await production.click();
  let dialog=page.getByRole('dialog');
  await expect(dialog.getByRole('heading',{name:'Évolution production',exact:true})).toBeVisible();
  await expect(dialog.locator('circle[data-hour="0"]')).toHaveAttribute('data-status','bad');
  await expect(dialog.locator('circle[data-hour="1"]')).toHaveAttribute('data-status','good');
  await expect(dialog.locator('circle[data-hour="2"]')).toHaveCount(0);
  await dialog.getByText('Détail des heures',{exact:true}).click();
  await expect(dialog.locator('[data-hour-detail="0"]')).toContainText('100,00');
  await page.screenshot({path:'.runtime/hourly-production-desktop.png',fullPage:true});
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(production).toBeFocused();
  await page.getByRole('button',{name:/^Évolution rebut/}).click();
  dialog=page.getByRole('dialog');
  const limit=dialog.getByLabel('Seuil de rebut (%)',{exact:true});
  await expect(limit).toHaveValue('7');
  await expect(dialog.locator('circle[data-hour="0"]')).toHaveAttribute('data-status','bad');
  await expect(dialog.locator('circle[data-hour="1"]')).toHaveAttribute('data-status','good');
  await expect(dialog.locator('circle[data-hour="3"]')).toHaveCount(0);
  await limit.fill('12');
  await expect(dialog.locator('circle[data-hour="0"]')).toHaveAttribute('data-status','good');
  await limit.fill('101');
  await expect(dialog.getByRole('alert')).toBeVisible();
  await limit.fill('7');
  await page.setViewportSize({width:390,height:844});
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await page.screenshot({path:'.runtime/hourly-reject-mobile.png',fullPage:true});
  await limit.fill('8.5');
  await dialog.getByRole('button',{name:'Fermer',exact:true}).click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.screenshot({path:'.runtime/hourly-circles-mobile.png',fullPage:true});
  await page.setViewportSize({width:1440,height:1100});
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByRole('navigation').getByRole('button',{name:'Historique des relevés',exact:true}).click();
  await page.getByRole('button',{name:/^Évolution rebut/}).click();
  await expect(page.getByLabel('Seuil de rebut (%)',{exact:true})).toHaveValue('8.5');
  expect(errors).toEqual([]);
});
