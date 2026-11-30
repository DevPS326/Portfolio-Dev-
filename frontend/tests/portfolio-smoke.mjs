// Portfolio smoke test: projects render, role tabs reorder them, links resolve, mobile layout fits.
//   node tests/portfolio-smoke.mjs <base-url> [screenshot-dir]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url);
const { chromium } = require('@playwright/test');
const [base, shots] = process.argv.slice(2);
const browser = await chromium.launch({ channel: process.env.E2E_BROWSER_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(base, { waitUntil: 'networkidle' });
// First screen: the five projects are visible without scrolling.
const heroCards = page.locator('.hero-projects li');
assert.equal(await heroCards.count(), 5);
const lastCard = await heroCards.nth(4).boundingBox();
assert.ok(lastCard && lastCard.y + lastCard.height <= 900, 'hero project cards should be above the fold: ' + JSON.stringify(lastCard));
if (shots) await page.screenshot({ path: `${shots}/portfolio-first-screen.png` });
const titles = async () => page.locator('.project-card h3').allInnerTexts();
assert.deepEqual(await titles(), ['EventEase', 'StreamForge', 'ResolveX', 'PathoVision', 'Revlytics']);
const order = {};
for (const [id, first] of [['A1', 'EventEase'], ['A2', 'StreamForge'], ['B', 'ResolveX'], ['C', 'PathoVision'], ['D', 'Revlytics']]) {
  await page.locator('.role-tabs button', { hasText: id + ' ·' }).click();
  const t = await titles();
  assert.equal(t[0], first, `role ${id}`);
  order[id] = t.slice(0, 2);
}
await page.locator('.role-tabs button', { hasText: 'All projects' }).click();
await page.locator('#projects').scrollIntoViewIfNeeded();
if (shots) await page.screenshot({ path: `${shots}/portfolio-projects.png` });
const links = [...new Set(await page.locator('.project-links a, .hero-live[href], .resumes a').evaluateAll((as) => as.map((a) => a.href)))];
const status = {};
for (const href of links) {
  const res = await page.request.get(href, { timeout: 120_000, maxRedirects: 5 });
  status[href] = res.status();
}
assert.ok(Object.values(status).every((s) => s < 400), JSON.stringify(status));
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + '#projects-C', { waitUntil: 'networkidle' });
assert.equal((await titles())[0], 'PathoVision');
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
assert.ok(overflow <= 1, 'horizontal overflow on mobile: ' + overflow);
await page.locator('#projects').scrollIntoViewIfNeeded();
if (shots) await page.screenshot({ path: `${shots}/portfolio-mobile.png` });
assert.deepEqual(errors, [], errors.join(' | '));
console.log(JSON.stringify({ ok: true, base, order, links: status }));
await browser.close();
