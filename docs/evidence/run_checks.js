// Automated checks for src/index.html (local file render). Run: node docs/evidence/run_checks.js
const { chromium } = require('playwright');
const path = require('path');
const url = 'file://' + path.resolve(__dirname, '../../src/index.html');
const out = [];
const log = (id, ok, note) => { out.push({ id, ok, note }); console.log((ok ? 'PASS ' : 'FAIL ') + id + ' - ' + note); };
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(url);
  // T-01/T-02 language switching
  const texts = {};
  for (const l of ['kk', 'ru', 'en']) {
    await p.click(`[data-testid="lang-${l}"]`);
    const lang = await p.getAttribute('html', 'lang');
    texts[l] = await p.innerText('h1');
    const pressed = await p.getAttribute(`[data-testid="lang-${l}"]`, 'aria-pressed');
    log('lang-' + l, lang === l && pressed === 'true', `html lang=${lang}, h1="${texts[l]}"`);
  }
  log('lang-texts-differ', new Set(Object.values(texts)).size === 3, 'h1 differs across kk/ru/en');
  // missing i18n keys
  const miss = await p.evaluate(() => { const k=[...document.querySelectorAll('[data-i18n]')].map(e=>e.dataset.i18n); return {n:k.length, empty:[...document.querySelectorAll('[data-i18n]')].filter(e=>!e.textContent.trim()).length}; });
  log('i18n-no-empty', miss.empty === 0, `${miss.n} data-i18n elements, ${miss.empty} empty`);
  // sections
  for (const s of ['intro','education','subjects','activities','projects','plans','contact','privacy']) {
    const c = await p.locator(`[data-section="${s}"]`).count();
    log('section-' + s, c >= 1, `data-section="${s}" count=${c}`);
  }
  // nav anchors
  const anchors = await p.$$eval('nav a[href^="#"]', as => as.map(a => a.getAttribute('href')));
  let bad = [];
  for (const a of anchors) if (!(await p.locator(a).count())) bad.push(a);
  log('nav-anchors', anchors.length >= 5 && bad.length === 0, `${anchors.length} anchors, broken: ${bad.join(',') || 'none'}`);
  // meta
  const meta = await p.evaluate(() => ({ cs: !!document.querySelector('meta[charset]'), vp: !!document.querySelector('meta[name=viewport]'), title: document.title, imgNoAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length }));
  log('meta', meta.cs && meta.vp && meta.title.length > 10 && meta.imgNoAlt === 0, JSON.stringify(meta));
  // links
  const links = await p.$$eval('a[href]', as => as.map(a => a.href));
  const insecure = links.filter(h => h.startsWith('http:'));
  const ext = [...new Set(links.filter(h => h.startsWith('https:')))];
  const srcs = await p.$$eval('[src],link[href]', es => es.map(e => e.src || e.href).filter(x => /^http:/.test(x)));
  log('https-only', insecure.length === 0 && srcs.length === 0, `external: ${ext.join(' ; ')}`);
  log('github-link', ext.some(h => h.startsWith('https://github.com/IssabekovGalymzhan')), 'profile link present');
  // overflow
  for (const w of [375, 768, 1440]) for (const l of ['kk','ru','en']) {
    await p.setViewportSize({ width: w, height: 800 });
    if (!(await p.isVisible(`[data-testid="lang-${l}"]`))) { await p.click('[data-testid="menu"]'); }
    await p.click(`[data-testid="lang-${l}"]`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    log(`overflow-${w}-${l}`, sw <= w, `scrollWidth=${sw}`);
  }
  // mobile menu
  await p.setViewportSize({ width: 375, height: 800 });
  const vis = await p.isVisible('[data-testid="menu"]');
  if (await p.getAttribute('[data-testid="menu"]','aria-expanded') !== 'true') await p.click('[data-testid="menu"]');
  const exp = await p.getAttribute('[data-testid="menu"]', 'aria-expanded');
  log('mobile-menu', vis && exp === 'true', `visible=${vis}, aria-expanded=${exp}`);
  // privacy text
  if (!(await p.isVisible('[data-testid="lang-en"]'))) { await p.click('[data-testid="menu"]'); }
  await p.click('[data-testid="lang-en"]');
  const pr = await p.innerText('[data-section="privacy"]');
  log('privacy-text', /personal data/i.test(pr) && /grades/i.test(pr), pr);
  // no console errors
  log('console-errors', errs.length === 0, errs.join(' | ') || 'none');
  // required content
  await p.setViewportSize({ width: 1440, height: 900 });
  const body = await p.innerText('body');
  for (const k of ['KBTU','Information Systems','History of Kazakhstan','World History','Witcher','Warcraft','Gymnasium','125 High School']) log('content-'+k, body.includes(k), k);
  await b.close();
  const fail = out.filter(o => !o.ok).length;
  console.log(`\nTOTAL ${out.length}, FAIL ${fail}`);
  process.exit(fail ? 1 : 0);
})();
