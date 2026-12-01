import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const pagesToCapture = [
  // 1. Event Management: Hero, Events Directory, Ticket Booking/Details
  {
    name: 'event-management-1.jpg',
    url: 'https://event-managment-roan.vercel.app/',
    scrollY: 0
  },
  {
    name: 'event-management-2.jpg',
    url: 'https://event-managment-roan.vercel.app/',
    scrollY: 850
  },
  {
    name: 'event-management-3.jpg',
    url: 'https://event-managment-roan.vercel.app/',
    scrollY: 1700
  },

  // 2. Calbra Sourcing Main: Hero, Sourcing Services, Manufacturing Capabilities
  {
    name: 'calbra-main-1.jpg',
    url: 'https://calbra-sourcing.vercel.app/',
    scrollY: 0
  },
  {
    name: 'calbra-main-2.jpg',
    url: 'https://calbra-sourcing.vercel.app/',
    scrollY: 900
  },
  {
    name: 'calbra-main-3.jpg',
    url: 'https://calbra-sourcing.vercel.app/',
    scrollY: 1850
  },

  // 3. Calbra Sourcing B2B Portal: Hero, Products/Suppliers, Workflow
  {
    name: 'calbra-portal-1.jpg',
    url: 'https://calbra-sourcing-1.vercel.app/',
    scrollY: 0
  },
  {
    name: 'calbra-portal-2.jpg',
    url: 'https://calbra-sourcing-1.vercel.app/',
    scrollY: 850
  },
  {
    name: 'calbra-portal-3.jpg',
    url: 'https://calbra-sourcing-1.vercel.app/',
    scrollY: 1750
  },

  // 4. SixxCrew FanHub: Hero, Community Features, Media Lounge
  {
    name: 'sixxcrew-1.jpg',
    url: 'https://msgsixxcrewfanhubplus.vercel.app/',
    scrollY: 0
  },
  {
    name: 'sixxcrew-2.jpg',
    url: 'https://msgsixxcrewfanhubplus.vercel.app/',
    scrollY: 900
  },
  {
    name: 'sixxcrew-3.jpg',
    url: 'https://msgsixxcrewfanhubplus.vercel.app/',
    scrollY: 1800
  }
];

async function captureMultiViews() {
  const outDir = path.resolve('public/projects');
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1.5 });

  for (const item of pagesToCapture) {
    console.log(`Capturing ${item.name} from ${item.url} at scroll ${item.scrollY}...`);
    try {
      await page.goto(item.url, { waitUntil: 'networkidle2', timeout: 45000 });
      await new Promise(r => setTimeout(r, 2500));

      if (item.scrollY > 0) {
        await page.evaluate((y) => {
          window.scrollTo(0, y);
        }, item.scrollY);
        await new Promise(r => setTimeout(r, 1500));
      }

      const outPath = path.join(outDir, item.name);
      await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
      console.log(`✅ Saved ${item.name}`);
    } catch (err) {
      console.error(`❌ Error on ${item.name}:`, err.message);
    }
  }

  await browser.close();
  console.log('🎉 All luxury multi-view screenshots captured successfully!');
}

captureMultiViews().catch(console.error);
