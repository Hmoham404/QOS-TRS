import {test,expect} from '@playwright/test';
import {departmentSeed} from '../src/departments.js';
import {newShiftRecord} from '../src/hourly.js';
import {sortingRecord} from '../src/sorting.js';
import {mockEmptyQuality} from './mock-quality.js';
import {readFileSync} from 'node:fs';
import ExcelJS from 'exceljs';

async function seed(page) {
  await page.clock.setFixedTime(new Date('2026-12-09T12:00:00Z'));
  const data=departmentSeed('assembly');
  const base=newShiftRecord({data,department:'assembly',scope:'test',date:'2026-12-09',shift:'Matin',press_id:data.presses[0].id,article_id:data.articles[0].id,operator_count:0,planned_qty:null,storage:{getItem:()=>null}});
  const row=sortingRecord({...base,sorting_hours:5.2,sorting_operators:8,sorting_good_qty:200,sorting_rejects:10});
  data.records=[row,{...row,id:crypto.randomUUID(),date:'2026-12-08',sorting_operators:9}];
  await page.addInitScript(data=>{
    if(!localStorage.getItem('single-group-test')) {
      localStorage.setItem('qos-department','assembly');localStorage.setItem('qos-assembly-v1',JSON.stringify(data));localStorage.setItem('single-group-test','1');
    }
  },data);
}

test('Anciens tris : chaque groupe est multiplié avant addition, historique et Excel cohérents, modification sans double calcul',async({page})=>{
  test.setTimeout(90000);await seed(page);await mockEmptyQuality(page);
  await page.goto('/',{waitUntil:'domcontentloaded'});await page.locator('.brand').click();
  const card=page.locator('.comparison-sorting-card');
  await expect(card.locator('.comparison-metrics strong').first()).toHaveText('41,60 h');
  await page.getByRole('button',{name:'Période',exact:true}).click();
  await page.getByLabel('Date de début',{exact:true}).fill('2026-12-08');
  await expect(card.locator('.comparison-metrics strong').first()).toHaveText('88,40 h');
  await card.getByText('Détail des équipes de tri',{exact:true}).click();
  await expect(card).toContainText('8 × 5,20 h');await expect(card).toContainText('9 × 5,20 h');
  await page.getByRole('navigation').getByRole('button',{name:'Historique des relevés',exact:true}).click();
  await expect(page.locator('tbody tr').first()).toContainText('41,60 h');
  const downloading=page.waitForEvent('download');
  await page.getByRole('button',{name:'Exporter Excel',exact:true}).click();
  const download=await downloading;const book=new ExcelJS.Workbook();await book.xlsx.load(readFileSync(await download.path()));
  const details=book.getWorksheet('Relevés'),column=details.getRow(1).values.indexOf('Heures de tri');
  expect([details.getCell(2,column).value,details.getCell(3,column).value].sort()).toEqual([41.6,46.8]);
  await page.locator('tbody tr').first().getByRole('button',{name:'Modifier',exact:true}).click();
  await expect(page.getByLabel('Nombre d’opérateurs · 1',{exact:true})).toHaveValue('8');
  await expect(page.getByLabel('Durée par opérateur (h) · 1',{exact:true})).toHaveValue('5.2');
  await expect(page.locator('.sorting-labor-total')).toContainText('41,60 h');
  await page.getByRole('button',{name:'Enregistrer les modifications',exact:true}).click();
  await expect(page.getByRole('status').filter({hasText:'Relevé enregistré'})).toBeVisible();
  const row=await page.evaluate(()=>JSON.parse(localStorage.getItem('qos-assembly-v1')).records.find(r=>r.date==='2026-12-09'));
  expect(row.sorting_labor).toEqual([{operators:8,hours:5.2}]);expect(row.sorting_hours).toBe(41.6);
  await page.locator('.brand').click();
  await expect(card.locator('.comparison-metrics strong').first()).toHaveText('41,60 h');
});

test('Opérateur : un ancien tri est repris comme un groupe MOD × durée et reste stable après sauvegarde',async({page})=>{
  test.setTimeout(90000);await seed(page);
  await page.goto('/operateur',{waitUntil:'domcontentloaded'});
  await page.locator('.op-activity').getByRole('button',{name:/^Tri/}).click();
  await page.locator('.op-department[data-department="assembly"]').click();
  await page.getByLabel('Date de production',{exact:true}).fill('2026-12-09');
  await page.getByRole('combobox',{name:'Poste',exact:true}).selectOption('Matin');
  await page.locator('.op-press').first().click();
  await expect(page.getByLabel('Nombre d’opérateurs · 1',{exact:true})).toHaveValue('8');
  await expect(page.getByLabel('Durée par opérateur (h) · 1',{exact:true})).toHaveValue('5.2');
  await expect(page.locator('.sorting-labor-total')).toContainText('41,60 h');
  await page.getByRole('button',{name:'Enregistrer le tri',exact:true}).click();
  await expect(page.locator('.op-status.saved')).toBeVisible();
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('.sorting-labor-total')).toContainText('41,60 h');
});
