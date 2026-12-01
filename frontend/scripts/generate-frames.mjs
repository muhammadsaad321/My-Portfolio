import PImage from 'pureimage';
import fs from 'fs';
import path from 'path';

// Generate 120 desktop frames (1280x720) and 60 mobile frames (720x405)
// representing a rotating 3D metallic server blade / data-matrix node with glowing core
async function generateFrames() {
  const desktopDir = path.resolve('public/frames/hero');
  const mobileDir = path.resolve('public/frames/hero-mobile');
  const workspaceDir = path.resolve('public/frames/workspace');

  fs.mkdirSync(desktopDir, { recursive: true });
  fs.mkdirSync(mobileDir, { recursive: true });
  fs.mkdirSync(workspaceDir, { recursive: true });

  console.log('Generating Desktop Hero Frames (120 frames)...');
  const totalDesktop = 120;
  const w = 1280;
  const h = 720;

  for (let i = 1; i <= totalDesktop; i++) {
    const img = PImage.make(w, h);
    const ctx = img.getContext('2d');
    const progress = (i - 1) / (totalDesktop - 1);
    const angle = progress * Math.PI * 2; // Full 360 rotation

    // Dark sleek backdrop gradient
    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, w, h);

    // Subtle ambient grid lines
    ctx.strokeStyle = '#0d1527';
    ctx.lineWidth = 1;
    for (let gx = 0; gx < w; gx += 80) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (let gy = 0; gy < h; gy += 80) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    const cx = w / 2;
    const cy = h / 2;

    // Outer Orbit Rings
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 260, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 310, 0, Math.PI * 2);
    ctx.stroke();

    // 3D Isometric projection of rotating server monolith
    // Box dimensions
    const boxW = 160;
    const boxH = 320;
    const boxD = 100;

    // 8 3D vertices
    const hw = boxW / 2;
    const hh = boxH / 2;
    const hd = boxD / 2;

    const vertices = [
      [-hw, -hh, -hd],
      [ hw, -hh, -hd],
      [ hw,  hh, -hd],
      [-hw,  hh, -hd],
      [-hw, -hh,  hd],
      [ hw, -hh,  hd],
      [ hw,  hh,  hd],
      [-hw,  hh,  hd]
    ];

    // Rotate around Y-axis (angle) and slightly tilt on X-axis (0.35 rad)
    const tiltX = 0.35;
    const cosY = Math.cos(angle);
    const sinY = Math.sin(angle);
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);

    const projected = vertices.map(([vx, vy, vz]) => {
      // Y rotation
      const x1 = vx * cosY + vz * sinY;
      const z1 = -vx * sinY + vz * cosY;
      // X tilt
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;

      const fov = 700;
      const scale = fov / (fov + z2 + 200);
      return [cx + x1 * scale, cy + y2 * scale, z2];
    });

    // Faces: Front, Back, Left, Right, Top, Bottom
    const faces = [
      { verts: [0, 1, 2, 3], normal: [0, 0, -1], baseColor: [15, 23, 42] },
      { verts: [5, 4, 7, 6], normal: [0, 0, 1],  baseColor: [30, 41, 59] },
      { verts: [4, 0, 3, 7], normal: [-1, 0, 0], baseColor: [20, 30, 48] },
      { verts: [1, 5, 6, 2], normal: [1, 0, 0],  baseColor: [24, 34, 54] },
      { verts: [4, 5, 1, 0], normal: [0, -1, 0], baseColor: [38, 52, 75] },
      { verts: [3, 2, 6, 7], normal: [0, 1, 0],  baseColor: [10, 16, 30] }
    ];

    // Compute face centroids for depth sorting
    faces.forEach(f => {
      let avgZ = 0;
      f.verts.forEach(vi => { avgZ += projected[vi][2]; });
      f.depth = avgZ / 4;
    });
    faces.sort((a, b) => b.depth - a.depth);

    // Draw faces with metallic PBR shading and server blade slots
    faces.forEach(f => {
      const p0 = projected[f.verts[0]];
      const p1 = projected[f.verts[1]];
      const p2 = projected[f.verts[2]];
      const p3 = projected[f.verts[3]];

      // Lighting calculation
      const lightFactor = Math.max(0.4, Math.min(1.0, 0.7 + (p0[0] - cx) / 800));
      const r = Math.floor(f.baseColor[0] * lightFactor);
      const g = Math.floor(f.baseColor[1] * lightFactor);
      const b = Math.floor(f.baseColor[2] * lightFactor);

      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.strokeStyle = '#06b6d4';
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p3[0], p3[1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Central Glowing Hexagonal Architecture Core
    ctx.fillStyle = 'rgba(6, 182, 212, 0.85)';
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting API Data Packet
    const packetAngle = angle * 2;
    const px = cx + Math.cos(packetAngle) * 260;
    const py = cy + Math.sin(packetAngle) * 80;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();

    // Data packet tracer line
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Frame stamp on image
    const filename = `frame_${String(i).padStart(4, '0')}.png`;
    const outPath = path.join(desktopDir, filename);
    await PImage.encodePNGToStream(img, fs.createWriteStream(outPath));

    if (i % 20 === 0 || i === totalDesktop) {
      console.log(`Generated ${i}/${totalDesktop} desktop frames`);
    }
  }

  console.log('Generating Mobile Frames (60 frames)...');
  const totalMobile = 60;
  const mw = 720;
  const mh = 405;

  for (let i = 1; i <= totalMobile; i++) {
    const img = PImage.make(mw, mh);
    const ctx = img.getContext('2d');
    const progress = (i - 1) / (totalMobile - 1);
    const angle = progress * Math.PI * 2;

    ctx.fillStyle = '#030712';
    ctx.fillRect(0, 0, mw, mh);

    const cx = mw / 2;
    const cy = mh / 2;

    // Glowing ring
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 130, 0, Math.PI * 2);
    ctx.stroke();

    // Central rotating 3D server icon
    const hw = 70;
    const hh = 140;
    const cosY = Math.cos(angle);
    const sinY = Math.sin(angle);

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2;

    // Monolith face
    const xOffset = cosY * hw;
    ctx.beginPath();
    ctx.moveTo(cx - xOffset, cy - hh);
    ctx.lineTo(cx + xOffset, cy - hh + sinY * 15);
    ctx.lineTo(cx + xOffset, cy + hh + sinY * 15);
    ctx.lineTo(cx - xOffset, cy + hh);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Core LED
    ctx.fillStyle = '#10b981';
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();

    const filename = `frame_${String(i).padStart(4, '0')}.png`;
    const outPath = path.join(mobileDir, filename);
    await PImage.encodePNGToStream(img, fs.createWriteStream(outPath));
  }

  // Also populate workspace sequence (40 frames)
  console.log('Generating Workspace Showcase Frames (40 frames)...');
  for (let i = 1; i <= 40; i++) {
    const img = PImage.make(800, 450);
    const ctx = img.getContext('2d');
    const progress = (i - 1) / 39;
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, 800, 450);

    // Dynamic wave matrix
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < 800; x += 15) {
      const y = 225 + Math.sin(x * 0.02 + progress * Math.PI * 2) * 50;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    const filename = `frame_${String(i).padStart(4, '0')}.png`;
    const outPath = path.join(workspaceDir, filename);
    await PImage.encodePNGToStream(img, fs.createWriteStream(outPath));
  }

  console.log('✅ ALL SEQUENCE FRAMES GENERATED SUCCESSFULLY!');
}

generateFrames().catch(console.error);
