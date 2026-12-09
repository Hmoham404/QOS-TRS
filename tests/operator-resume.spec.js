import { test, expect } from '@playwright/test';
import { departmentSeed } from '../src/departments.js';
import { newShiftRecord, applyHourly, emptyHour, withShiftTime } from '../src/hourly.js';

test('Un clic sur une ligne déjà saisie reprend ses heures et ses paramètres sans créer de relevé', async ({ page }) => {
  const data = departmentSeed('assembly');
  const press = data.presses[0], article = data.articles[0];
  const base = newShiftRecord({ data, department: 'assembly', scope: 'test',
    date: '2026-12-08', shift: 'Matin', press_id: press.id, article_id: article.id,
    operator_count: 3, planned_qty: 900, storage: { getItem: () => null } });
  const record = applyHourly(withShiftTime(base, '07:00', '16:00'), [
    { ...emptyHour(0), good_qty: 120 }, { ...emptyHour(1), good_qty: 130 },
  ]);
  data.records = [record];
  await page.addInitScript(data => {
    localStorage.setItem('qos-assembly-v1', JSON.stringify(data));
  }, data);
  await page.goto('/operateur');
  await page.locator('.op-department[data-department="assembly"]').click();
  await page.getByLabel('Date de production', { exact: true }).fill(record.date);
  await page.getByRole('combobox', { name: 'Poste', exact: true }).selectOption('Matin');
  const line = page.locator('.op-press').filter({ hasText: press.name });
  await expect(line).toContainText('Par heure · 2 h');
  await line.click();
  await expect(page.locator('.op-progress-text')).toContainText('2 / 9 heures saisies');
  await expect(page.locator('.op-kpis').getByText('250', { exact: true })).toBeVisible();
  const snapshot = await page.evaluate(() => ({
    session: JSON.parse(localStorage.getItem('qos-operator-v1:local')),
    records: JSON.parse(localStorage.getItem('qos-assembly-v1')).records,
  }));
  expect(snapshot.records).toEqual([record]);
  expect(snapshot.session).toMatchObject({ shift_start: '07:00', shift_end: '16:00',
    machines: [{ press_id: press.id, article_id: article.id, operator_count: 3, planned_qty: 900, record_id: record.id }] });
  // Returning to setup leaves the line selected: clicking it must still reopen it.
  await page.getByRole('button', { name: 'Changer de machine', exact: true }).click();
  await page.getByLabel('Date de production', { exact: true }).fill(record.date);
  await page.getByRole('combobox', { name: 'Poste', exact: true }).selectOption('Matin');
  await expect(line).toHaveAttribute('aria-pressed', 'true');
  await line.click();
  await expect(page.locator('.op-progress-text')).toContainText('2 / 9 heures saisies');
});
