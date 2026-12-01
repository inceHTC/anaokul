import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// Satori WOFF2 ve birleşik işaretleri desteklemez. Fredoka ş/ğ/İ için hazır
// glif içermediğinden OG görsellerinde Nunito 800 (latin + latin-ext) kullanılır.
const assets = path.join(process.cwd(), "src/assets");
const assetsPromise = Promise.all([
  readFile(path.join(assets, "fonts/nunito-latin-800.woff")),
  readFile(path.join(assets, "fonts/nunito-latin-ext-800.woff")),
  readFile(path.join(assets, "brand/ilke-logo-og.png")),
]);

// Logodaki "i · l · k · e" harf renkleri
const LETTERS = ["#7535a1", "#fd9e01", "#03a7ad", "#e8355f"];

/** Marka OG şablonu: krem zemin, gerçek logo, harf renklerinden şeritler. */
export async function renderOg({
  eyebrow,
  title,
  footer,
}: {
  eyebrow: string;
  title: string;
  footer: string;
}) {
  const [latin, latinExt, logo] = await assetsPromise;
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const titleSize = title.length > 60 ? 60 : 72;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#fffaf2",
        fontFamily: "Nunito, NunitoExt",
        color: "#2b1a10",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px 64px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- satori yalnızca <img> destekler */}
        <img src={logoSrc} alt={footer} height={168} width={248} />
        <div
          style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}
        >
          <div style={{ fontSize: 30, color: "#7535a1", display: "flex" }}>
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: titleSize,
              lineHeight: 1.08,
              marginTop: 18,
              display: "flex",
            }}
          >
            {title}
          </div>
        </div>
      </div>
      <div style={{ display: "flex", width: 120 }}>
        {LETTERS.map((color) => (
          <div
            key={color}
            style={{ flex: 1, background: color, display: "flex" }}
          />
        ))}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Nunito", data: latin, style: "normal", weight: 800 },
        { name: "NunitoExt", data: latinExt, style: "normal", weight: 800 },
      ],
    },
  );
}
