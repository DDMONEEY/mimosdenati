/**
 * Gera `public/og-image.jpg` (1200×630), usada no compartilhamento do site
 * em redes sociais e no WhatsApp. Uso: npm run og-image
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const images = path.join(root, "public", "images");

const WIDTH = 1200;
const HEIGHT = 630;
const TILE = 168;
const GAP = 22;
const names = ["family-2", "pet-1", "travel-3", "couple-1", "kid-1", "travel-1"];

const roundedMask = Buffer.from(
  `<svg width="${TILE}" height="${TILE}"><rect width="${TILE}" height="${TILE}" rx="14" fill="#fff"/></svg>`,
);

const gridLeft = 610;
const gridTop = (HEIGHT - (TILE * 2 + GAP)) / 2;

const tiles = await Promise.all(
  names.map(async (name, index) => ({
    input: await sharp(path.join(images, `${name}-sq.webp`))
      .resize(TILE, TILE)
      .composite([{ input: roundedMask, blend: "dest-in" }])
      .png()
      .toBuffer(),
    left: gridLeft + (index % 3) * (TILE + GAP),
    top: Math.round(gridTop + Math.floor(index / 3) * (TILE + GAP)),
  })),
);

const text = Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <rect x="560" y="0" width="640" height="${HEIGHT}" fill="#e8ede2"/>
  <text x="70" y="150" font-family="Arial, sans-serif" font-size="17" font-weight="700" letter-spacing="5" fill="#61765a">FOTOÍMÃS PERSONALIZADOS</text>
  <text x="68" y="262" font-family="Georgia, serif" font-size="66" fill="#2a2f29">Mimos de Nati</text>
  <text x="70" y="330" font-family="Georgia, serif" font-style="italic" font-size="31" fill="#4c5d47">Memórias que o tempo</text>
  <text x="70" y="372" font-family="Georgia, serif" font-style="italic" font-size="31" fill="#4c5d47">não apaga.</text>
  <text x="70" y="480" font-family="Arial, sans-serif" font-size="21" fill="#666c61">Kits com 6, 9 ou 12 unidades · 5×5 cm</text>
</svg>`);

await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: "#faf7f2" } })
  .composite([{ input: text, left: 0, top: 0 }, ...tiles])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(root, "public", "og-image.jpg"));

console.log("✓ public/og-image.jpg");
