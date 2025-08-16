const { test, expect } = require('@playwright/test');

test('Verify dark mode toggle on newscientist.com', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.addInitScript(() => {
    localStorage.setItem('colourSchemeAppearance', 'Dark');
  });

  await page.goto('https://www.newscientist.com/', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load');

  const htmlClass = await page.evaluate(() => document.documentElement.className);
  console.log("HTML class after load:", htmlClass);
  expect(htmlClass.includes('Dark')).toBeTruthy();

  const gotItButton = page.locator('button:has-text("Got It")');
  if (await gotItButton.isVisible()) {
    await gotItButton.click();
  }

  await expect(gotItButton).toHaveCount(0);

  const toggle = page.locator('#appearance-toggle');
  await toggle.click({ force: true }); // ✅ force click to bypass overlay

  await page.waitForTimeout(2000);

  const newClass = await page.evaluate(() => document.documentElement.className);
  console.log("HTML class after toggle:", newClass);
  expect(newClass.includes('Light')).toBeTruthy();

  await context.close();
});
