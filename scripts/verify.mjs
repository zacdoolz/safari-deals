import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const PORT = 4173;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOTS_DIR = path.resolve('screenshots');

fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

const server = spawn(
  'npx',
  ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'],
  { stdio: ['ignore', 'pipe', 'pipe'] }
);

let browser;
try {
  await waitForServer(BASE_URL);

  browser = await chromium.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });

  const context = await browser.newContext({
    viewport: { width: 430, height: 932 },
    deviceScaleFactor: 2
  });
  const page = await context.newPage();

  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(`console.error: ${msg.text()} (${msg.location()?.url || ''})`);
    }
  });
  page.on('response', (res) => {
    if (res.status() >= 400) {
      errors.push(`HTTP ${res.status()}: ${res.url()}`);
    }
  });
  page.on('pageerror', (err) => {
    errors.push(`pageerror: ${err.message}`);
  });
  page.on('requestfailed', (req) => {
    errors.push(`requestfailed: ${req.url()} (${req.failure()?.errorText})`);
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  // 1. home-collapsed.png
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'home-collapsed.png') });

  // 2. home-expanded.png
  await page.getByTestId('plan-trip-toggle').click();
  await page.getByTestId('plan-trip-expanded').waitFor({ state: 'visible' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'home-expanded.png') });

  // 3. results-list.png
  await page.getByTestId('trip-search-btn').click();
  await page.waitForTimeout(200);
  const headingAfterSearch = await page.getByTestId('deals-section-heading').textContent();
  assert(headingAfterSearch === 'Results', `Expected heading "Results", got "${headingAfterSearch}"`);
  await page.getByTestId('deals-section-heading').scrollIntoViewIfNeeded();
  await page.evaluate(() => {
    const el = document.querySelector('[data-testid="deals-section-heading"]');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 14);
  });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'results-list.png') });

  // 4. results-map.png
  await page.getByTestId('toggle-map').click();
  await page.getByTestId('deals-leaflet-map').waitFor({ state: 'visible' });
  await page.waitForTimeout(450);
  await page.evaluate(() => {
    const el = document.querySelector('[data-testid="deals-section-heading"]');
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 14);
  });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'results-map.png') });

  // 5. search-page.png
  await page.getByTestId('nav-search').click();
  await page.getByTestId('search-editorial-page').waitFor({ state: 'visible' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'search-page.png') });

  // 6. calendar.png
  await page.getByTestId('nav-calendar').click();
  await page.getByTestId('calendar-page').waitFor({ state: 'visible' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'calendar.png') });

  // 7. account-sheet.png
  await page.getByTestId('nav-home').click();
  await page.getByTestId('toggle-list').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.getByTestId('avatar-button').click();
  await page.getByTestId('account-sheet').waitFor({ state: 'visible' });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SCREENSHOTS_DIR, 'account-sheet.png') });

  // Functional interactive checks across S1-S10
  // S10 sub-screen check
  await page.getByTestId('account-row-saved').click();
  await page.waitForTimeout(100);
  await page.getByTestId('account-sheet-close').click();

  // S1 live search filter check
  await page.getByTestId('toggle-list').click();
  await page.getByTestId('top-search-input').fill('Marula');
  await page.waitForTimeout(100);
  assert(
    (await page.getByTestId('deals-count').textContent()) === '1',
    'Expected S1 search for "Marula" to show 1 deal'
  );
  await page.getByTestId('top-search-input').fill('');

  // S4 International rate toggle check
  await page.getByTestId('plan-trip-toggle').click();
  await page.getByTestId('residency-intl').click();
  await page.waitForTimeout(100);
  const intlPrice = await page.getByTestId('lodge-price-marula-ridge').textContent();
  assert(intlPrice === 'R5 400', `Expected International rate R5 400, got ${intlPrice}`);
  assert(
    (await page.getByTestId('sa-id-req-marula-ridge').count()) === 0,
    'Expected SA ID required line to hide for International'
  );
  await page.getByTestId('residency-sa').click();
  await page.getByTestId('plan-trip-toggle').click();

  // S6 Check availability -> creates Pending enquiry -> increments S7 badge (2 -> 3)
  const initialBadge = Number(await page.getByTestId('pending-count-value').textContent());
  await page.getByTestId('check-avail-marula-ridge').click();
  await page.waitForTimeout(100);
  const updatedBadge = Number(await page.getByTestId('pending-count-value').textContent());
  assert(updatedBadge === initialBadge + 1, `Expected S7 badge ${initialBadge + 1}, got ${updatedBadge}`);

  // S9 Quick confirm -> Confirmed row + calendar tick + S7 badge decrement + S3 100% when all pending confirmed
  await page.getByTestId('nav-calendar').click();
  const quickBtns = page.locator('[data-testid^="quick-confirm-"]');
  const pendingCountBeforeConfirm = await quickBtns.count();
  for (let i = 0; i < pendingCountBeforeConfirm; i += 1) {
    await quickBtns.first().click();
    await page.waitForTimeout(60);
  }
  const finalBadge = Number(await page.getByTestId('pending-count-value').textContent());
  assert(finalBadge === 0, `Expected S7 pending badge to reach 0 after confirming all, got ${finalBadge}`);
  assert(
    await page.getByTestId('cal-day-2027-01-14').evaluate((el) => el.classList.contains('confirmed')),
    'Expected 2027-01-14 calendar day to have confirmed tick after Quick confirm'
  );
  await page.getByTestId('nav-home').click();
  const s3Progress = await page.getByTestId('booking-progress-bar').getAttribute('aria-valuenow');
  assert(s3Progress === '100', `Expected S3 progress bar 100 after confirming, got ${s3Progress}`);

  // S8 category tile -> S5 Results
  await page.getByTestId('nav-search').click();
  await page.getByTestId('category-tile-Big Five').click();
  await page.waitForTimeout(120);
  assert(
    (await page.getByTestId('deals-section-heading').textContent()) === 'Results',
    'Expected category tile tap to open S5 Results'
  );

  // Horizontal overflow check
  const overflowX = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  assert(!overflowX, 'Expected zero horizontal page overflow at 430px viewport');

  if (errors.length > 0) {
    throw new Error(`Browser errors detected:\n${errors.join('\n')}`);
  }

  console.log('PLAYWRIGHT_VERIFY_OK: 0 console errors, 7 screenshots captured, all functional checks passed.');
} finally {
  if (browser) await browser.close();
  server.kill('SIGTERM');
}
