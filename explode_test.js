const puppeteer = require('/home/hermes/.hermes/cache/scratch/node_modules/puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-gpu']});
  const page = await browser.newPage();
  page.on('pageerror', e => console.log('PAGEERROR:', e.message.slice(0, 200)));
  await page.setViewport({width: 1400, height: 900});
  await page.goto('https://rhombusmaximus.github.io/ply2d-demo/', {waitUntil: 'networkidle2', timeout: 90000});
  await page.waitForFunction('window.__ready === true', {timeout: 90000});
  console.log('prefers-reduced-motion:', await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
  await page.screenshot({path: '/tmp/live_ex_before.png'});
  await page.evaluate(() => window.__stacks[0].explode());
  await new Promise(r => setTimeout(r, 350));
  await page.screenshot({path: '/tmp/live_ex_mid.png'});
  await new Promise(r => setTimeout(r, 1200));
  await page.screenshot({path: '/tmp/live_ex_late.png'});
  const np = require('child_process');
  console.log(np.execSync(`python3 -c "
import numpy as np
from PIL import Image
a=np.asarray(Image.open('/tmp/live_ex_before.png').convert('RGB'),dtype=int)
m=np.asarray(Image.open('/tmp/live_ex_mid.png').convert('RGB'),dtype=int)
l=np.asarray(Image.open('/tmp/live_ex_late.png').convert('RGB'),dtype=int)
print('mid-frame diff:', (abs(a-m).sum(axis=2)>10).sum())
print('late-frame diff:', (abs(m-l).sum(axis=2)>10).sum())
"`).toString());
  await browser.close();
})();
