/**
 * Logo hazırlama betiği (bir kez çalıştırılır, çıktılar repoya eklenir).
 *
 *   node scripts/process-logo.mjs <kaynak.png>
 *
 * 1. Kenarlardan başlayan taşma dolgusu (flood fill) ile dış beyaz zemini
 *    şeffaf yapar; bulutun içindeki beyaz korunur.
 * 2. Çıktılar:
 *    public/brand/ilke-logo.png        tam logo (şeffaf, kırpılmış)
 *    src/app/icon.png                  favicon (okul binası kesiti)
 *    src/app/apple-icon.png            iOS ana ekran simgesi
 */
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
// sharp, next'in bağımlılığı olarak kurulu gelir.
const sharp = require(
  require.resolve("sharp", { paths: [require.resolve("next")] }),
);

const src = process.argv[2];
if (!src) throw new Error("Kaynak logo yolu verin.");

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// Beyaza yakın (ve hafif gri kenar yumuşatma) pikseller zemin sayılır.
const isBackground = (i) =>
  data[i] > 238 && data[i + 1] > 238 && data[i + 2] > 238;

const visited = new Uint8Array(W * H);
const stack = [];
for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);

while (stack.length) {
  const p = stack.pop();
  if (visited[p]) continue;
  visited[p] = 1;
  const i = p * 4;
  if (!isBackground(i)) continue;
  data[i + 3] = 0;
  const x = p % W;
  const y = (p - x) / W;
  if (x > 0) stack.push(p - 1);
  if (x < W - 1) stack.push(p + 1);
  if (y > 0) stack.push(p - W);
  if (y < H - 1) stack.push(p + W);
}

// Şeffaf zemine komşu, açık renkli kenar piksellerini yumuşat (beyaz hale kalmasın).
for (let p = 0; p < W * H; p++) {
  const i = p * 4;
  if (data[i + 3] === 0) continue;
  const x = p % W;
  const y = (p - x) / W;
  const nearTransparent =
    (x > 0 && data[i - 4 + 3] === 0) ||
    (x < W - 1 && data[i + 4 + 3] === 0) ||
    (y > 0 && data[i - W * 4 + 3] === 0) ||
    (y < H - 1 && data[i + W * 4 + 3] === 0);
  if (nearTransparent) {
    const lightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
    if (lightness > 200)
      data[i + 3] = Math.round(255 * (1 - (lightness - 200) / 55));
  }
}

const base = () => sharp(data, { raw: { width: W, height: H, channels: 4 } });
const out = (p) => {
  mkdirSync(path.dirname(p), { recursive: true });
  return p;
};

// Tam logo
await base()
  .trim()
  .resize({ width: 1200 })
  .png({ compressionLevel: 9 })
  .toFile(out("public/brand/ilke-logo.png"));

// OG görselleri için küçük kopya (satori'ye data URL olarak gömülür)
await base()
  .trim()
  .resize({ width: 360 })
  .png({ compressionLevel: 9 })
  .toFile(out("src/assets/brand/ilke-logo-og.png"));

// Favicon: okul binası (koordinatlar 1536 px genişliğe göre)
const S = W / 1536;
const crop = (l, t, w, h) => ({
  left: Math.round(l * S),
  top: Math.round(t * S),
  width: Math.round(w * S),
  height: Math.round(h * S),
});
const house = await base()
  .extract(crop(585, 40, 370, 320))
  .png()
  .toBuffer();
await sharp(house)
  .resize(512, 512, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .png()
  .toFile(out("src/app/icon.png"));
await sharp(house)
  .resize(160, 160, {
    fit: "contain",
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  })
  .extend({ top: 10, bottom: 10, left: 10, right: 10, background: "#fff7ea" })
  .flatten({ background: "#fff7ea" })
  .png()
  .toFile(out("src/app/apple-icon.png"));

console.log("Logo dosyaları hazır.");
