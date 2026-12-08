import { test, expect } from '@playwright/test';
import { normalizeQualityRecords } from '../server/quality-defects.js';

const entries = [
  {id:'1',production_date:'2026-12-07',department:'Injection',machine_code:'D140.1',product_reference:'MOULE',note:'REF_ARTICLE: KIKO-1',work_order:'OF-1',scrap_qty:10,defect_breakdown:[{type:'Rayure',qty:8},{type:'Bavure',qty:2}]},
  {id:'2',production_date:'2026-12-07',department:'Assemblage',machine_code:'Ligne A',product_reference:'KIKO-2',scrap_qty:20,defect_breakdown:[{type:'Point blanc',qty:20}]},
  {id:'3',production_date:'2026-12-07',department:'Serigraphie',machine_code:'Ligne D',product_reference:'KIKO-3',scrap_qty:5,defect_breakdown:[{type:'Point noir',qty:3}]},
];

test('Le rapport affiche le Pareto qualité par département, filtre les défauts et les imprime',async({page,context})=>{
  test.setTimeout(90000);
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.clock.setFixedTime(new Date('2026-12-07T12:00:00Z'));
  await page.addInitScript(()=>{window.print=()=>{};});
  await page.route('**/api/rh-pointage?**',route=>{
    const q=new URL(route.request().url()).searchParams;
    return route.fulfill({json:{status:'empty',hours:null,from:q.get('from'),to:q.get('to'),coveredDates:[],missingDates:[],reviewCount:0}});
  });
  await page.route('**/api/quality-defects?**',route=>{
    const q=new URL(route.request().url()).searchParams;
    return route.fulfill({json:normalizeQualityRecords(entries,q.get('from'),q.get('to'))});
  });
  await page.goto('/');
  await page.getByRole('button',{name:'Rapport de production',exact:true}).click();
  const dialog=page.getByRole('dialog');
  await expect(dialog).toBeVisible({timeout:30000});
  const quality=dialog.getByRole('region',{name:'Pareto des défauts',exact:true});
  await expect(quality.locator('[data-quality-department="total"] header strong')).toHaveText('35 défauts');
  await expect(quality.locator('.quality-pareto-block')).toHaveCount(6);
  await expect(quality.locator('[data-quality-department="assembly"] header strong')).toHaveText('20 défauts');
  await expect(quality.locator('.quality-warning')).toContainText('1 saisie(s)');
  await expect(quality.locator('[data-quality-department="screen-printing"]')).toContainText('Défaut non renseigné');
  await quality.getByLabel('Département des défauts').selectOption('assembly');
  await quality.getByLabel('Type de défaut',{exact:true}).selectOption('point blanc');
  await expect(quality.locator('.quality-pareto-block')).toHaveCount(1);
  await expect(quality.locator('tbody tr')).toHaveCount(1);
  await expect(quality.locator('tbody tr')).toContainText('100,0 %');
  await quality.getByLabel('Département des défauts').selectOption('injection');
  await quality.getByLabel('Type de défaut',{exact:true}).selectOption('bavure');
  await quality.getByLabel('Équipement des défauts').selectOption('D140.1');
  await quality.getByLabel('Article des défauts').selectOption('KIKO-1');
  await expect(quality.locator('[data-quality-department="total"] header strong')).toHaveText('2 défauts');
  await expect(quality.locator('.quality-warning')).toHaveCount(0);
  await quality.getByText('Voir les saisies qualité',{exact:true}).click();
  await expect(quality.locator('.quality-source-details')).toContainText('OF-1');
  await expect(quality.locator('.quality-source-details')).not.toContainText('Rayure');
  await quality.screenshot({path:'.runtime/quality-pareto-desktop.png'});
  await page.setViewportSize({width:390,height:844});
  expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  await quality.scrollIntoViewIfNeeded();
  await page.screenshot({path:'.runtime/quality-pareto-mobile.png'});
  await dialog.getByRole('button',{name:'Imprimer / PDF',exact:true}).click();
  const printed=page.frameLocator('iframe[title="Imprimer le rapport"]').locator('.quality-print');
  await expect(printed.getByRole('heading',{name:'Pareto des défauts',exact:true})).toBeAttached();
  await expect(printed.locator('svg')).toHaveCount(1);
  await expect(printed.locator('tbody tr')).toHaveCount(1);
  await expect(printed.locator('tbody')).toContainText('Bavure');
  await expect(printed.locator('tbody')).not.toContainText('Point blanc');
  const iframe=page.frames().find(frame=>frame.parentFrame());
  const paper=await context.newPage();
  await paper.setViewportSize({width:794,height:1123});
  await paper.setContent(await iframe.content());
  await paper.emulateMedia({media:'print'});
  await paper.locator('.quality-print').screenshot({path:'.runtime/quality-pareto-print.png'});
  await paper.close();
  await dialog.getByLabel('Date du rapport').fill('2026-12-08');
  await expect(quality.getByText('Aucune saisie qualité pour cette période.',{exact:true})).toBeVisible();
  await dialog.getByRole('button',{name:'Semaine',exact:true}).click();
  await expect(quality.locator('[data-quality-department="total"] header strong')).toHaveText('35 défauts');
  await page.route('**/api/quality-defects?**',route=>route.fulfill({status:503,json:{error:'unavailable'}}));
  await dialog.getByRole('button',{name:'Actualiser le rapport',exact:true}).click();
  await expect(quality.getByRole('alert')).toContainText('indisponibles');
  await expect(quality.locator('.quality-pareto-block')).toHaveCount(0);
  expect(errors).toEqual([]);
});
