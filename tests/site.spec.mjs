import { test, expect } from '@playwright/test';

test('alle interne pagina’s, afbeeldingen en schermbreedtes', async ({ page, baseURL }) => {
  const links = new Set(['/']);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const path of links) {
    const response = await page.goto(path);
    expect(response.status(), path).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    const targets = await page.locator('a').evaluateAll((nodes) => nodes.map((a) => a.href));
    for (const href of targets) {
      const url = new URL(href);
      if (url.origin === baseURL) links.add(url.pathname);
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = 'eager';
          return img.decode();
        }),
      );
    });
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 860 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect.soft(overflow, path + ' op ' + width + 'px').toBe(0);
    }
  }
  expect(links.size).toBeGreaterThanOrEqual(17);
  expect(errors).toEqual([]);
});

test('carrousel werkt vooruit, achteruit en rond', async ({ page }) => {
  await page.goto('/');
  const next = page.getByRole('button', { name: 'Volgende dia' });
  await next.click();
  await expect(page.locator('#current')).toHaveText('02');
  await page.getByRole('button', { name: 'Vorige dia' }).dblclick();
  await expect(page.locator('#current')).toHaveText('03');
  await next.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Onze diensten', exact: true }).click();
  await expect(page).toHaveURL(/#diensten$/);
});

for (const width of [390, 1440]) {
  test('dienst selecteren en offerte voorbereiden op ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    await page.goto('/');
    if (width < 960) await page.getByRole('button', { name: 'Hoofdmenu' }).click();
    const menu = page.getByRole('button', { name: 'Dienstenmenu' });
    await menu.click();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await page.locator('nav').getByText('Alarmopvolging').click();
    await page.locator('main').getByText('Offerte aanvragen').click();
    await expect(page.locator('select')).toHaveValue('Alarmopvolging');
    await page.locator('form button[type=submit]').click();
    await expect(page.locator('form :invalid').first()).toBeVisible();
    await page.getByLabel('Naam').fill('Test');
    await page.getByLabel('E-mailadres').fill('test@example.com');
    await page.getByLabel('Locatie').fill('Hengelo');
    await page.getByLabel('Bericht').fill('Testaanvraag');
    await expect(page.locator('form :invalid')).toHaveCount(0);
  });
}

test('contactformulier handelt fouten af zonder gegevensverlies', async ({ page }) => {
  await page.goto('/contact/');
  await page.locator('form').evaluate((form) => (form.dataset.endpoint = '/test-form'));
  await page.route('**/test-form', (route) => route.fulfill({ status: 503 }));
  await page.getByLabel('Naam').fill('Test');
  await page.getByLabel('E-mailadres').fill('test@example.com');
  await page.getByLabel('Bericht').fill('Testbericht');
  const submit = page.locator('button[type=submit]');
  await submit.click();
  await expect(page.getByRole('status')).toContainText('niet gelukt');
  await expect(page.getByLabel('Bericht')).toHaveValue('Testbericht');
  await page.route('**/test-form', (route) => route.fulfill({ status: 200, json: {} }));
  await submit.click();
  await expect(page.getByRole('status')).toContainText('verzonden');
  await expect(page.getByLabel('Bericht')).toHaveValue('');
});
