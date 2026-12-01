import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

/**
 * Generates a looping .webm preview for every project card.
 * Projects with multiple screenshots become a crossfading slideshow that
 * reveals every page inside the card; single-image projects get a slow
 * cinematic pan so no card is ever a static thumbnail.
 */
const PROJECTS = [
  { id: 'event-management', images: ['/projects/event-management-1.jpg', '/projects/event-management-2.jpg', '/projects/event-management-3.jpg'] },
  { id: 'calbra-sourcing-main', images: ['/projects/calbra-main-1.jpg', '/projects/calbra-main-2.jpg', '/projects/calbra-main-3.jpg'] },
  { id: 'calbra-sourcing-portal', images: ['/projects/calbra-portal-1.jpg', '/projects/calbra-portal-2.jpg', '/projects/calbra-portal-3.jpg'] },
  { id: 'sixxcrew-fanhub', images: ['/projects/sixxcrew-1.jpg', '/projects/sixxcrew-2.jpg', '/projects/sixxcrew-3.jpg'] },
  { id: 'mvmh', images: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'only-strength', images: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'rehab-portal', images: ['https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'barter-exchange', images: ['https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'air-closet', images: ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'ic-flow-hrm', images: ['https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'home-plate', images: ['https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80'] },
  { id: 'vantar-routing', images: ['https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80'] },
];

const outDir = path.resolve('public/videos');
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage();
await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded', timeout: 60000 });

for (const project of PROJECTS) {
  const base64 = await page.evaluate(async (images) => {
    const W = 1280;
    const H = 720;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    canvas.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const loaded = await Promise.all(
      images.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
          })
      )
    );

    ctx.fillStyle = '#08080c';
    ctx.fillRect(0, 0, W, H);

    const stream = canvas.captureStream(30);
    const mimeType = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find((m) => MediaRecorder.isTypeSupported(m));
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 1800000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const stopped = new Promise((resolve) => { recorder.onstop = resolve; });

    const perImageMs = images.length > 1 ? 4200 : 6200;
    const fadeMs = 1100;
    const totalMs = perImageMs * loaded.length;
    const startTime = performance.now();

    const drawCover = (img, scale, alpha, pan = 0) => {
      if (!img) return;
      const ir = img.width / img.height;
      const cr = W / H;
      let dw, dh;
      if (ir > cr) { dh = H * scale; dw = dh * ir; }
      else { dw = W * scale; dh = dw / ir; }
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (W - dw) / 2 + pan, (H - dh) / 2, dw, dh);
      ctx.globalAlpha = 1;
    };
    const smooth = (t) => t * t * (3 - 2 * t);

    let raf = 0;
    const render = (now) => {
      const elapsed = now - startTime;
      const index = Math.min(Math.floor(elapsed / perImageMs), loaded.length - 1);
      const local = Math.min((elapsed - index * perImageMs) / perImageMs, 1);
      const eased = smooth(local);
      const zoom = 1 + eased * 0.035;
      const pan = (eased - 0.5) * 12;

      ctx.fillStyle = '#08080c';
      ctx.fillRect(0, 0, W, H);
      drawCover(loaded[index], zoom, 1, pan);

      const fadeProgress = Math.min(local / (fadeMs / perImageMs), 1);
      if (index > 0 && fadeProgress < 1) {
        const previous = 1 - smooth(fadeProgress);
        drawCover(loaded[index - 1], 1 + previous * 0.035, previous, (previous - 0.5) * 12);
      }

      // Soft cinematic vignette + page counter
      const grad = ctx.createLinearGradient(0, H * 0.55, 0, H);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(0,0,0,0.45)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
      ctx.font = '500 18px monospace';
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.fillText(`${String(index + 1).padStart(2, '0')} / ${String(loaded.length).padStart(2, '0')}`, W - 92, H - 28);

      if (elapsed < totalMs) raf = requestAnimationFrame(render);
    };

    recorder.start();
    raf = requestAnimationFrame(render);
    await new Promise((r) => setTimeout(r, totalMs));
    recorder.stop();
    await stopped;
    cancelAnimationFrame(raf);
    canvas.remove();

    const blob = new Blob(chunks, { type: mimeType });
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.readAsDataURL(blob);
    });
  }, project.images);

  const file = path.join(outDir, `${project.id}.webm`);
  fs.writeFileSync(file, Buffer.from(base64, 'base64'));
  console.log(`✅ ${project.id}.webm (${(fs.statSync(file).size / 1024).toFixed(0)} KB)`);
}

await browser.close();
console.log('All project videos generated.');
