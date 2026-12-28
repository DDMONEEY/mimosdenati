/**
 * Otimiza as fotos de `image-sources/` e grava versões WebP em `public/images/`.
 *
 * Para cada arquivo `nome.jpg|png|webp` gera:
 *   - nome-sq.webp  → recorte quadrado 480×480 (usado nos fotoímãs)
 *   - nome-md.webp  → 800 px de largura   (apenas para os nomes em LARGE)
 *   - nome-lg.webp  → 1400 px de largura  (apenas para os nomes em LARGE)
 *
 * Uso: npm run images
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "image-sources");
const outputDir = path.join(root, "public", "images");

/** Fotos que também aparecem em tamanho grande (galeria e seção Sobre). */
const LARGE = new Set([
  "family-1",
  "family-2",
  "travel-1",
  "pet-1",
  "couple-1",
  "couple-2",
  "moment-2",
]);

await mkdir(outputDir, { recursive: true });

const files = (await readdir(sourceDir)).filter((file) =>
  /\.(jpe?g|png|webp)$/i.test(file),
);

for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(sourceDir, file);

  await sharp(input)
    .resize(480, 480, { fit: "cover", position: "attention" })
    .webp({ quality: 74 })
    .toFile(path.join(outputDir, `${name}-sq.webp`));

  if (LARGE.has(name)) {
    for (const [suffix, width] of [
      ["md", 800],
      ["lg", 1400],
    ]) {
      await sharp(input)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 76 })
        .toFile(path.join(outputDir, `${name}-${suffix}.webp`));
    }
  }

  console.log(`✓ ${name}`);
}

console.log(`\n${files.length} imagens otimizadas em public/images/`);
