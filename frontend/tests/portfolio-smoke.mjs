// Portfolio smoke test: hero and portrait on the first screen, three flagship projects, additional work and experience, résumé lenses
// reorder them, every project and résumé link resolves, mobile fits, no console errors.
//   node tests/portfolio-smoke.mjs <base-url> [screenshot-dir]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const require = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url);
const { chromium } = require('@playwright/test');
const [base, shots] = process.argv.slice(2);
const browser = await chromium.launch({ channel: process.env.E2E_BROWSER_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(base, { waitUntil: 'networkidle' });

// First screen: name, portrait and both calls to action without scrolling.
await page.getByRole('heading', { level: 1, name: /Dev Pratap Singh/ }).waitFor();
const portrait = await page.locator('.hero-photo img').evaluate((img) => img.complete && img.naturalWidth > 0);
assert.ok(portrait, 'portrait did not load');
const actions = await page.locator('.hero-actions').boundingBox();
assert.ok(actions && actions.y + actions.height <= 900, 'hero actions should be above the fold: ' + JSON.stringify(actions));
if (shots) await page.screenshot({ path: `${shots}/portfolio-first-screen.png` });

const titles = async () => page.locator('.project-title').allInnerTexts();
assert.deepEqual(await titles(), ['StreamForge', 'EventEase', 'Mine Change Detection']);
const order = {};
for (const [label, first] of [['Full-stack', 'EventEase'], ['Backend / SDE', 'StreamForge'], ['Full-stack AI', 'StreamForge'], ['Machine learning', 'Mine Change Detection'], ['Analytics', 'Mine Change Detection']]) {
  await page.locator('.lens-tabs button', { hasText: label }).first().click();
  const t = await titles();
  assert.equal(t[0], first, `lens ${label}`);
  order[label] = t.slice(0, 2);
}
await page.locator('.lens-tabs button', { hasText: 'Everything' }).click();
const links = [...new Set(await page.locator('.project-links a, .lens a[href^="/Dev_"]').evaluateAll((as) => as.map((a) => a.href)))];
const status = {};
for (const href of links) {
  const res = await page.request.get(href, { timeout: 120_000, maxRedirects: 5 });
  status[href] = res.status();
}
assert.ok(Object.values(status).every((s) => s < 400), JSON.stringify(status));

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(base + '#work-C', { waitUntil: 'networkidle' });
assert.equal((await titles())[0], 'Mine Change Detection');
assert.deepEqual(await page.locator('.experience-heading h3').allInnerTexts(), ['ResolveX', 'Adani Natural Resources', 'Voke AI']);
assert.deepEqual(await page.locator('.additional-card h4').allInnerTexts(), ['PathoVision', 'Revlytics']);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
assert.ok(overflow <= 1, 'horizontal overflow on mobile: ' + overflow);
if (shots) await page.screenshot({ path: `${shots}/portfolio-mobile.png` });
assert.deepEqual(errors, [], errors.join(' | '));
console.log(JSON.stringify({ ok: true, base, order, links: status }));
await browser.close();
