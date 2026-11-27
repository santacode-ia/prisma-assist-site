import { chromium, expect } from '@playwright/test';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {channel:process.env.BROWSER_CHANNEL||'chrome'}) });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
const apiErrors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') {
  if(m.location().url.includes('/api/demo/'))apiErrors.push(m.text());
  else errors.push(m.text());
} });
try {
  const base=process.argv[2] || 'http://127.0.0.1:5186';
  await page.goto(base, { waitUntil: 'networkidle' });
  await expect(page.locator('.brand')).toHaveAttribute('aria-label',/PRISMA ASSIST/);
  for(const panel of ['.flow-panel','.inbox-panel','.operation-panel'])await expect(page.locator(panel)).toHaveCount(1);
  const inbox=page.locator('.inbox-panel'),lightBox=await inbox.boundingBox();
  await page.getByRole('button',{name:'Tema escuro',exact:true}).focus();
  await page.keyboard.press('Enter');
  await expect(inbox).toHaveAttribute('data-inbox-theme','dark');
  assert.deepEqual(await inbox.boundingBox(),lightBox);
  await page.getByRole('button',{name:'Tema claro',exact:true}).click();
  await expect(inbox).toHaveAttribute('data-inbox-theme','light');
  await expect(page.locator('.institutional-block')).toHaveCount(3);
  await expect(page.locator('.carousel-bar')).toHaveCount(3);
  await expect(page.locator('.benefit-current')).toHaveCount(0);
  await page.locator('.reference-carousel').scrollIntoViewIfNeeded();
  await page.locator('.carousel-container').focus();
  await page.keyboard.press('Home');
  const current = page.locator('.carousel-slide[data-current]');
  await expect(current).toContainText('Como funciona');
  await page.keyboard.press('ArrowRight');
  await expect(current).toContainText('Impacto na');
  await page.keyboard.press('ArrowLeft');
  await expect(current).toContainText('Como funciona');
  // The original component pauses autoplay while keyboard focus is inside
  await page.locator('.carousel-container').evaluate(e => e.blur());
  await page.mouse.move(2, 2);
  for (const label of ['Impacto na', 'Supervis', 'Como funciona']) {
    await expect(current).toContainText(label, { timeout: 4500 });
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.scroll-stack')).toHaveCount(0);
  const frozen = await current.textContent();
  await page.waitForTimeout(3300);
  assert.equal(await current.textContent(), frozen);
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await page.setViewportSize({width:1440,height:900});
  for(const [label,path] of [['Soluções','/solucoes'],['Empresa','/empresa'],['Contato','/contato'],['Testar','/testar'],['Plataforma','/']]){
    await page.locator('.site-header nav').getByRole('link',{name:label,exact:true}).click();
    await expect(page).toHaveURL(new URL(path,base).href);
    await expect(page.locator('h1')).toBeVisible();
    if(path==='/testar'){
      await expect(page.getByRole('heading',{name:'Visão do cliente'})).toBeVisible();
      await expect(page.locator('.demo-error, .demo-client-compose input:enabled')).toHaveCount(1);
    }
  }
  assert.deepEqual(errors, []);
  console.log('PASS: five routes/navigation, branding, panels, Inbox theme/geometry, carousel keyboard/loop, reduced motion, responsive overflow and console');
  if(apiErrors.length)console.log('LIMITATION: demo API unavailable; visible error state verified. Real Groq messaging was not tested.');
} finally {
  await browser.close();
}
