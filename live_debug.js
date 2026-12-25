const puppeteer = require('/home/hermes/.hermes/cache/scratch/node_modules/puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu']});
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('PAGEERROR:', e.message.slice(0, 250)));
  page.on('console', m => console.log('CONSOLE[' + m.type() + ']:', m.text().slice(0, 250)));
  page.on('requestfailed', r => console.log('REQFAIL:', r.url().slice(0, 200), r.failure() && r.failure().errorText));
  page.on('response', r => { if (r.status() >= 400) console.log('HTTP', r.status(), r.url().slice(0, 200)); });
  await page.goto('https://rhombusmaximus.github.io/ply2d-demo/', {waitUntil: 'networkidle2', timeout: 90000});
  await new Promise(r => setTimeout(r, 8000));
  await browser.close();
})();
