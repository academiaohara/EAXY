import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function colorDist(r1, g1, b1, r2, g2, b2) {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

function removeBgFloodFill(buf, width, height) {
  const corners = [
    0,
    (width - 1) * 4,
    (height - 1) * width * 4,
    ((height - 1) * width + (width - 1)) * 4,
  ];
  const transparentCorners = corners.every((idx) => buf[idx + 3] < 10);
  if (transparentCorners) return;

  let br = 0;
  let bg = 0;
  let bb = 0;
  for (const idx of corners) {
    br += buf[idx];
    bg += buf[idx + 1];
    bb += buf[idx + 2];
  }
  br /= 4;
  bg /= 4;
  bb /= 4;

  const total = width * height;
  const visited = new Uint8Array(total);
  const cleared = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const tryPush = (p) => {
    if (visited[p]) return;
    visited[p] = 1;
    const idx = p * 4;
    if (buf[idx + 3] < 10 || colorDist(buf[idx], buf[idx + 1], buf[idx + 2], br, bg, bb) <= 34) {
      cleared[p] = 1;
      buf[idx] = 0;
      buf[idx + 1] = 0;
      buf[idx + 2] = 0;
      buf[idx + 3] = 0;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < width; x += 1) {
    tryPush(x);
    tryPush((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    tryPush(y * width);
    tryPush(y * width + (width - 1));
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % width;
    const y = (p - x) / width;
    if (x > 0) tryPush(p - 1);
    if (x < width - 1) tryPush(p + 1);
    if (y > 0) tryPush(p - width);
    if (y < height - 1) tryPush(p + width);
  }

  // Suavizado de frontera (2 pasadas) para evitar halo blanco sin tocar blancos interiores.
  let frontier = cleared;
  for (let pass = 0; pass < 2; pass += 1) {
    const next = new Uint8Array(frontier);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const p = y * width + x;
        if (frontier[p]) continue;
        const nearCleared =
          (x > 0 && frontier[p - 1]) ||
          (x < width - 1 && frontier[p + 1]) ||
          (y > 0 && frontier[p - width]) ||
          (y < height - 1 && frontier[p + width]);
        if (!nearCleared) continue;
        const idx = p * 4;
        const r = buf[idx];
        const g = buf[idx + 1];
        const b = buf[idx + 2];
        const dist = colorDist(r, g, b, br, bg, bb);
        if (Math.min(r, g, b) >= 175 && dist <= 88) {
          const factor = clamp((dist - 24) / 64, 0, 1);
          const a = Math.round(buf[idx + 3] * factor);
          buf[idx + 3] = a;
          if (a === 0) {
            buf[idx] = 0;
            buf[idx + 1] = 0;
            buf[idx + 2] = 0;
            next[p] = 1;
          } else {
            const af = a / 255;
            buf[idx] = clamp(Math.round(255 - (255 - r) / af), 0, 255);
            buf[idx + 1] = clamp(Math.round(255 - (255 - g) / af), 0, 255);
            buf[idx + 2] = clamp(Math.round(255 - (255 - b) / af), 0, 255);
          }
        }
      }
    }
    frontier = next;
  }
}

function removeBgInkLuminance(buf, width, height) {
  const total = width * height;
  for (let p = 0; p < total; p += 1) {
    const idx = p * 4;
    const origAlpha = buf[idx + 3] / 255;
    if (origAlpha < 0.04) {
      buf[idx] = 0;
      buf[idx + 1] = 0;
      buf[idx + 2] = 0;
      buf[idx + 3] = 0;
      continue;
    }
    const r = buf[idx];
    const g = buf[idx + 1];
    const b = buf[idx + 2];
    const rawAlpha = (Math.max(255 - r, 255 - g, 255 - b) / 255) * origAlpha;
    if (rawAlpha < 0.06) {
      buf[idx] = 0;
      buf[idx + 1] = 0;
      buf[idx + 2] = 0;
      buf[idx + 3] = 0;
      continue;
    }
    const a = clamp(Math.pow((rawAlpha - 0.06) / 0.94, 0.85), 0, 1);
    const denom = Math.max(a, 0.08);
    buf[idx] = clamp(Math.round(255 - (255 - r) / denom), 0, 255);
    buf[idx + 1] = clamp(Math.round(255 - (255 - g) / denom), 0, 255);
    buf[idx + 2] = clamp(Math.round(255 - (255 - b) / denom), 0, 255);
    buf[idx + 3] = Math.round(a * 255);
  }
}

export async function processSketchPng({ input, output, width: outW, height: outH, mode = "floodfill" }) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const buf = Buffer.from(data);

  if (mode === "ink") {
    removeBgInkLuminance(buf, info.width, info.height);
  } else {
    removeBgFloodFill(buf, info.width, info.height);
  }

  const trimmed = await sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 2 })
    .png()
    .toBuffer({ resolveWithObject: true });

  const innerW = Math.max(1, Math.round(outW * 0.88));
  const innerH = Math.max(1, Math.round(outH * 0.88));

  const fitted = await sharp(trimmed.data)
    .resize(innerW, innerH, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  fs.mkdirSync(path.dirname(output), { recursive: true });
  await sharp({
    create: {
      width: outW,
      height: outH,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fitted, gravity: "center" }])
    .png({ compressionLevel: 9, palette: false })
    .toFile(output);

  const verify = await sharp(output).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const vw = verify.info.width;
  const vh = verify.info.height;
  const vb = verify.data;
  const cornerAlpha = [
    vb[3],
    vb[(vw - 1) * 4 + 3],
    vb[(vh - 1) * vw * 4 + 3],
    vb[((vh - 1) * vw + (vw - 1)) * 4 + 3],
  ];
  const bytes = fs.statSync(output).size;
  return { output, width: vw, height: vh, kb: Number((bytes / 1024).toFixed(1)), cornerAlpha };
}

function parseArgs(argv) {
  const args = {};
  for (const item of argv) {
    if (!item.startsWith("--")) continue;
    const [k, ...rest] = item.slice(2).split("=");
    args[k] = rest.join("=");
  }
  return args;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, "/")}` || process.argv[1]?.endsWith("notebook-sketch-png.mjs")) {
  const args = parseArgs(process.argv.slice(2));
  const mode = args.mode || "floodfill";
  if (args.batch) {
    const items = JSON.parse(fs.readFileSync(args.batch, "utf8"));
    for (const item of items) {
      const res = await processSketchPng({ ...item, mode: item.mode || mode });
      console.log(`${res.output} | ${res.width}x${res.height} | ${res.kb} KB | corners=[${res.cornerAlpha.join(",")}]`);
    }
  } else if (args.in && args.out && args.w && args.h) {
    const res = await processSketchPng({
      input: args.in,
      output: args.out,
      width: Number(args.w),
      height: Number(args.h),
      mode,
    });
    console.log(`${res.output} | ${res.width}x${res.height} | ${res.kb} KB | corners=[${res.cornerAlpha.join(",")}]`);
  } else {
    console.error("Uso: node scripts/notebook-sketch-png.mjs --mode=floodfill|ink (--batch=fichero.json | --in=... --out=... --w=... --h=...)");
    process.exit(1);
  }
}
