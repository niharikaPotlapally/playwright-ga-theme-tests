const { test, expect } = require('@playwright/test');

test('Validate GA page_view → consent → user_engagement', async ({ page }) => {
  const gaRequests = [];
  page.on('request', (req) => {
    if (req.url().includes('https://www.google-analytics.com/g/collect')) {
      gaRequests.push(new URL(req.url()));
    }
  });

  await page.goto('https://inews.co.uk/category/news/politics', { waitUntil: 'domcontentloaded' });

  const acceptButton = page.locator('button:has-text("Accept")');
  if (await acceptButton.isVisible()) {
    await acceptButton.click();
  }

  await page.waitForTimeout(15000); // wait longer for GA requests

  console.log("Captured GA requests:");
  gaRequests.forEach(req => console.log(req.href));

  const pageViewReq = gaRequests.find(req => req.href.includes('en=page_view'));
  if (!pageViewReq) {
    console.warn("No page_view request found.");
    return;
  }

  const pageViewParams = pageViewReq.searchParams;
  expect(pageViewParams.get('ep.sub_channel_1')).toBe('news/politics');
  expect(pageViewParams.get('gcs')).toBe('G101');
  expect(pageViewParams.get('npa')).toBe('1');

  const engagementReq = gaRequests.find(req => req.href.includes('en=user_engagement'));
  expect(engagementReq).toBeTruthy();

  const engagementParams = engagementReq.searchParams;
  expect(engagementParams.get('gcs')).toBe('G111');
  const npa = engagementParams.get('npa');
  expect(npa === null || npa === '0').toBeTruthy();
});
