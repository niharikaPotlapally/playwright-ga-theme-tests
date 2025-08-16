# Playwright JS Tests

This project contains two test suites using Playwright for automated browser testing.

## Test Suite 1: GA checks on iNews Politics
- Navigates to https://inews.co.uk/category/news/politics in a mobile Chrome browser from the UK.
- Validates Google Analytics page_view and user_engagement events.
- Handles consent modal and verifies DOM changes.

## Test Suite 2: Dark Mode on NewScientist
- Navigates to https://www.newscientist.com/ in a desktop Chrome browser from the UK with Dark Mode.
- Validates dark mode appearance and local storage.
- Handles consent modal and toggles theme to Light.

## How to Run
1. Run `npm install` to install dependencies.
2. Run tests using `npx playwright test`.
