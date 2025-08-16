const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  projects: [
    {
      name: 'Mobile Chrome UK',
      use: {
        browserName: 'chromium',
        viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (Linux; Android 10; Mobile) Chrome/90.0.4430.93 Mobile Safari/537.36',
        locale: 'en-GB',
      },
    },
    {
      name: 'Desktop Chrome UK',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 800 },
        locale: 'en-GB',
      },
    },
  ],
});
