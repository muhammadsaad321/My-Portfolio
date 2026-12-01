import puppeteer from 'puppeteer';
import path from 'path';

async function captureCalbraMain() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });

  console.log('Navigating to https://calbra-sourcing.vercel.app/ ...');
  await page.goto('https://calbra-sourcing.vercel.app/', { waitUntil: 'networkidle2', timeout: 45000 });
  await new Promise(r => setTimeout(r, 4000));

  const outPath = path.resolve('public/projects/calbra-main.jpg');
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 95 });
  console.log('✅ Captured calbra-main.jpg successfully!');

  await browser.close();
}

captureCalbraMain().catch(console.error);
