import { test, expect } from '@playwright/test';
import { mockEmptyQuality } from './mock-quality.js';
test.setTimeout(90000);

async function enterGroups(page) {
  await page.getByLabel('Nombre d’opérateurs · 1',{exact:true}).fill('3');
  await page.getByLabel('Durée par opérateur (h) · 1',{exact:true}).fill('5');
  await page.getByRole('button',{name:'Ajouter un groupe',exact:true}).click();
  await page.getByLabel('Nombre d’opérateurs · 2',{exact:true}).fill('1');
  await page.getByLabel('Durée par opérateur (h) · 2',{exact:true}).fill('6');
  await expect(page.locator('.sorting-labor-total')).toContainText('21,00 h');
  await expect(page.locator('.sorting-labor-total')).toContainText('4');
}

test('Saisie atelier : groupes du tri, brouillon, enregistrement, reprise et synthèse', async ({page}) => {
  await mockEmptyQuality(page);
  await page.goto('/',{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Saisie de production',exact:true}).click();
  await page.getByLabel('Activité du relevé').selectOption('sorting');
  await page.getByLabel('Date du tri',{exact:true}).fill('2026-12-09');
  await enterGroups(page);
  await page.getByLabel('Quantité bonne après tri',{exact:true}).fill('950');
  await page.getByLabel('Quantité rebut',{exact:true}).fill('50');
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Saisie de production',exact:true}).click();
  await expect(page.getByLabel('Durée par opérateur (h) · 2',{exact:true})).toHaveValue('6');
  await page.screenshot({path:'.runtime/sorting-labor-entry-desktop.png',fullPage:true});
  await page.getByRole('button',{name:'Enregistrer le relevé',exact:true}).click();
  await expect(page.getByRole('status').filter({hasText:'Relevé enregistré'})).toBeVisible();
  const row = await page.evaluate(() => JSON.parse(localStorage.getItem('qos-injection-v1')).records.find(r => r.date === '2026-12-09'));
  expect(row.sorting_hours).toBe(21); expect(row.sorting_operators).toBe(4);
  expect(row.sorting_labor).toEqual([{operators:3,hours:5},{operators:1,hours:6}]);
  await page.locator('tbody tr').filter({hasText:'Tri uniquement'}).getByRole('button',{name:'Modifier',exact:true}).click();
  await expect(page.getByLabel('Nombre d’opérateurs · 1',{exact:true})).toHaveValue('3');
  await page.getByRole('button',{name:'Supprimer le groupe 2',exact:true}).click();
  await expect(page.locator('.sorting-labor-total')).toContainText('15,00 h');
  await page.locator('.brand').click();
  await page.getByLabel('Date analysée').fill('2026-12-09');
  const card = page.locator('.comparison-sorting-card');
  await expect(card.locator('.comparison-metrics strong')).toHaveText(['21,00 h','4','950','50']);
  await card.getByText('Détail des équipes de tri',{exact:true}).click();
  await expect(card).toContainText('3 × 5,00 h + 1 × 6,00 h');
});

test('Opérateur : mêmes groupes, sauvegarde du brouillon et reprise après enregistrement sur mobile', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('/operateur',{waitUntil:'domcontentloaded'});
  await page.locator('.op-activity').getByRole('button',{name:/^Tri/}).click();
  await page.getByLabel('Date de production',{exact:true}).fill('2026-12-09');
  await page.getByRole('combobox',{name:'Poste',exact:true}).selectOption('Matin');
  await page.locator('.op-press').first().click();
  await page.getByRole('button',{name:'Commencer le tri',exact:true}).click();
  await enterGroups(page);
  await page.locator('.op-field').filter({hasText:'Quantité conforme'}).locator('input').fill('950');
  await page.locator('.op-field').filter({hasText:'Rebut après tri'}).locator('input').fill('50');
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.getByLabel('Durée par opérateur (h) · 2',{exact:true})).toHaveValue('6');
  await page.getByRole('button',{name:'Enregistrer le tri',exact:true}).click();
  await expect(page.locator('.op-status.saved')).toBeVisible();
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('.sorting-labor-total')).toContainText('21,00 h');
  await expect(page.getByLabel('Nombre d’opérateurs · 2',{exact:true})).toHaveValue('1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({path:'.runtime/sorting-labor-operator-mobile.png',fullPage:true});
});
