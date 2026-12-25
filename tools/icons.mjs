// Generates minimalist mineral-slate herbarium card PNG icons for Nature Heuristics (zero dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

// Distance to a crisp hexagonal outline centered at (cx, cy) with circumradius R
function sdHexOutline(px, py, cx, cy, R, halfStroke) {
  const verts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6; // pointy-top hexagon
    verts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
  }
  let best = Infinity;
  for (let i = 0; i < 6; i++) {
    const [ax, ay] = verts[i];
    const [bx, by] = verts[(i + 1) % 6];
    best = Math.min(best, sdSegment(px, py, ax, ay, bx, by));
  }
  return best - halfStroke;
}

// Golden-angle phyllotaxis seed positions centered around (0, -0.055)
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const seeds = [];
for (let i = 0; i < 13; i++) {
  const r = i === 0 ? 0 : 0.025 * Math.sqrt(i);
  const theta = i * GOLDEN_ANGLE;
  seeds.push([Math.cos(theta) * r, -0.055 + Math.sin(theta) * r, i === 0 ? 0.0145 : 0.0115]);
}

const bgSlate = [0x2c, 0x4a, 0x3e];     // deep conifer mineral slate
const cardBack = [0xd4, 0xdd, 0xd6];    // ash celadon back card
const cardFront = [0xf4, 0xf6, 0xf3];   // lichen-linen paper card
const ink = [0x1e, 0x26, 0x22];         // charcoal pine ink
const mossLine = [0x4c, 0x6b, 0x5d];    // muted sage hex stroke
const ochre = [0xa8, 0x89, 0x52];       // mineral ochre seed accent

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSlate;

      // Tilted back specimen card for subtle layered paper depth
      const cos = Math.cos(0.105), sin = Math.sin(0.105);
      const bu = u * cos - v * sin - 0.015;
      const bv = u * sin + v * cos + 0.01;
      const dBack = sdRoundedBox(bu, bv, 0.255, 0.315, 0.04);
      if (dBack < aa) col = blend(col, cardBack, 0.44 * (0.5 - dBack / aa + 0.5));

      // Front paper card
      const dCard = sdRoundedBox(u, v, 0.255, 0.315, 0.04);
      col = blend(col, cardFront, 0.5 - dCard / (aa * 1.2));

      // Honeycomb hexagonal cell frame
      const dHex = sdHexOutline(u, v, 0, -0.055, 0.132, 0.008);
      if (dHex < aa) col = blend(col, mossLine, 0.72 * (0.5 - dHex / aa));

      // Fibonacci golden-angle phyllotaxis seeds inside the hexagon
      for (let i = 0; i < seeds.length; i++) {
        const [sx, sy, sr] = seeds[i];
        const dSeed = Math.hypot(u - sx, v - sy) - sr;
        if (dSeed < aa) {
          col = blend(col, i === 0 ? ochre : mossLine, (i === 0 ? 0.96 : 0.88) * (0.5 - dSeed / aa));
        }
      }

      // Minimalist hairline field-note rules near bottom of the card
      const dLine1 = sdSegment(u, v, -0.13, 0.142, 0.13, 0.142) - 0.011;
      const dLine2 = sdSegment(u, v, -0.08, 0.198, 0.08, 0.198) - 0.0085;
      if (dLine1 < aa) col = blend(col, ink, 0.86 * (0.5 - dLine1 / aa));
      if (dLine2 < aa) col = blend(col, ink, 0.46 * (0.5 - dLine2 / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
