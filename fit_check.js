const puppeteer = require('/home/hermes/.hermes/cache/scratch/node_modules/puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu']});
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('PAGEERROR:', e.message.slice(0,200)));
  await page.setViewport({width: 1200, height: 700});
  await page.goto('http://127.0.0.1:8911/', {waitUntil: 'networkidle2', timeout: 60000});
  await page.waitForFunction('window.__ready === true', {timeout: 60000});
  // verify no clipping: per-card, canvas content must touch neither top nor bottom edge for most of a spin
  const r = await page.evaluate(async () => {
    const res = [];
    for (let i = 0; i < window.__stacks.length; i++) {
      const cv = window.__stacks[i].render ? document.querySelectorAll('.card canvas')[i] : null;
      res.push({canvas: !!cv, w: cv && cv.width, h: cv && cv.height});
    }
    return res;
  });
  console.log('canvases:', JSON.stringify(r));
  await new Promise(rs => setTimeout(rs, 3500));
  await page.screenshot({path: '/home/hermes/ply2d-demo/fit_check.png', clip: {x: 20, y: 100, width: 660, height: 400}});
  await browser.close();
})();
