import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const targets = [
  {
    url: 'https://event-managment-roan.vercel.app/',
    name: 'event-management.jpg'
  },
  {
    url: 'https://msgsixxcrewfanhubplus.vercel.app/',
    name: 'sixxcrew-fanhub.jpg'
  },
  {
    url: 'https://calbra-sourcing.vercel.app/admin',
    name: 'calbra-admin.jpg'
  },
  {
    url: 'https://calbra-sourcing-1.vercel.app/',
    name: 'calbra-sourcing.jpg'
  }
];

async function capture() {
  const outDir = path.resolve('public/projects');
  fs.mkdirSync(outDir, { recursive: true });

  console.log('Launching headless browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

  for (const t of targets) {
    console.log(`Navigating to ${t.url}...`);
    try {
      await page.goto(t.url, { waitUntil: 'networkidle2', timeout: 45000 });
      await new Promise(r => setTimeout(r, 3000)); // wait for full UI animations to settle
      const outPath = path.join(outDir, t.name);
      await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
      console.log(`✅ Captured ${t.name}`);
    } catch (err) {
      console.error(`❌ Failed ${t.url}:`, err.message);
    }
  }

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(console.error);
