import puppeteer from 'puppeteer';
import path from 'path';

async function recaptureCalbra() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  // 1920x1080 high-DPI desktop view
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });

  console.log('Navigating to https://calbra-sourcing-1.vercel.app/ ...');
  await page.goto('https://calbra-sourcing-1.vercel.app/', { waitUntil: 'networkidle2', timeout: 45000 });
  await new Promise(r => setTimeout(r, 4000)); // wait for full hero fonts & graphics to render

  const outPath = path.resolve('public/projects/calbra-sourcing.jpg');
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 95 });
  console.log('✅ Recaptured calbra-sourcing.jpg in ultra-high quality!');

  await browser.close();
}

recaptureCalbra().catch(console.error);
