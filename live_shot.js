const puppeteer = require('/home/hermes/.hermes/cache/scratch/node_modules/puppeteer-core');
(async () => {
  const errors = [];
  const browser = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu']});
  const page = await browser.newPage();
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !m.text().includes('favicon')) errors.push('CONSOLE: ' + m.text()); });
  page.on('requestfailed', r => errors.push('REQFAIL: ' + r.url()));
  await page.setViewport({width: 1400, height: 900});
  await page.goto('https://rhombusmaximus.github.io/ply2d-demo/', {waitUntil: 'networkidle2', timeout: 90000});
  await page.waitForFunction('window.__ready === true', {timeout: 90000});
  await new Promise(r => setTimeout(r, 2500));
  await page.screenshot({path: '/home/hermes/ply2d-demo/live_t0.png'});
  await new Promise(r => setTimeout(r, 2000));
  await page.screenshot({path: '/home/hermes/ply2d-demo/live_t1.png'});
  console.log('LIVE errors:', errors.length ? errors : 'NONE');
  await browser.close();
})();
