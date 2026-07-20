import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "icons");
mkdirSync(outDir, { recursive: true });

const BG = "#08090a";
const LIME = "#c8ff3d";

function iconSvg(size, { maskable = false } = {}) {
  const pad = maskable ? size * 0.2 : size * 0.12;
  const inner = size - pad * 2;
  const fontSize = inner * 0.62;
  return `
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="${BG}"/>
  <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central"
    font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="${fontSize}"
    fill="${LIME}">F</text>
</svg>`;
}

const targets = [
  { file: "icon-192.png", size: 192 },
  { file: "icon-512.png", size: 512 },
  { file: "maskable-192.png", size: 192, maskable: true },
  { file: "maskable-512.png", size: 512, maskable: true },
  { file: "apple-touch-icon.png", size: 180 },
];

for (const t of targets) {
  const svg = iconSvg(t.size, { maskable: t.maskable });
  await sharp(Buffer.from(svg)).png().toFile(join(outDir, t.file));
  console.log("generated", t.file);
}
