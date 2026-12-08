import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { aggregate, percent } from '../src/domain.js';
const rows = JSON.parse(readFileSync(new URL('../src/seed.json',import.meta.url))).records.filter(row => row.date === '2026-10-08');

test('Performance : seules les saisies filtrées expliquent le taux, puis accès à la courbe', async ({page}) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.clock.setFixedTime(new Date('2026-10-08T12:00:00Z'));
  await page.goto('/');
  await page.locator('.brand').click();
  await page.getByLabel('Date analysée').fill('2026-10-08');
  await page.locator('.comparison-card[data-department="injection"]').getByRole('button', {name:/^Performance/}).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading',{name:'Performance · Données du calcul'})).toBeVisible();
  await expect(dialog.getByTestId('metric-detail-value')).toHaveText(percent(aggregate(rows).performance));
  await expect(dialog.locator('.metric-source')).toHaveCount(9);
  await expect(dialog.locator('.metric-source').first()).toContainText('Cycle (s/pièce)');
  await expect(dialog.locator('.metric-source').first()).toContainText('D140.1');
  await expect(dialog.locator('table')).toHaveCount(0);
  await page.setViewportSize({width:390,height:844});
  expect(await dialog.evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true);
  await dialog.screenshot({path:'.runtime/metric-details-mobile.png'});
  await dialog.getByRole('button',{name:'Voir la courbe',exact:true}).click();
  await expect(page.getByRole('dialog').getByRole('heading',{name:'Performance · Évolution'})).toBeVisible();
  expect(errors).toEqual([]);
});

test('La carte Performance du tableau de bord ouvre aussi ses saisies au clavier', async ({page}) => {
  await page.goto('/');
  await page.getByRole('button',{name:'Vue d’ensemble',exact:true}).click();
  const card = page.getByRole('button',{name:'Performance',exact:true});
  await card.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading',{name:'Performance · Données du calcul'})).toBeVisible();
  await expect(dialog.locator('.metric-source')).toHaveCount(63);
  await dialog.getByRole('button',{name:'Fermer',exact:true}).click();
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
});
