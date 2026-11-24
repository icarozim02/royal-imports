/* eslint-disable @next/next/no-img-element -- ImageResponse (Satori) só desenha <img>; next/image não existe aqui. */
import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

// Cartão da prévia de link (WhatsApp, Instagram, Google), usado pela home e por /p/<id>.
// Sem preço: o WhatsApp guarda a prévia por muito tempo e preço velho seria informação falsa.
export const OG_SIZE = { width: 1200, height: 630 };

const INK = "#1E2023";
const MUTED = "#5C5E63";
const GOLD = "#A7834B";

const publicFile = (p: string) => path.join(/*turbopackIgnore: true*/ process.cwd(), "public", p);

async function bottle(imagePath: string | null): Promise<{ src: string; surface: string } | null> {
  if (!imagePath) return null;
  try {
    const file = publicFile(imagePath);
    const png = await sharp(file).resize({ height: 560, fit: "inside" }).png().toBuffer();
    // O painel usa a cor do canto da foto, para o fundo do estúdio não virar um retângulo.
    const { data } = await sharp(file).extract({ left: 2, top: 2, width: 1, height: 1 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    return { src: `data:image/png;base64,${png.toString("base64")}`, surface: `rgb(${data[0]},${data[1]},${data[2]})` };
  } catch {
    return null; // sem foto o cartão continua de pé, só com a marca
  }
}

export async function shareCard({ headline, subline, footer, imagePath }: {
  headline: string[];
  subline?: string;
  footer: string;
  imagePath: string | null;
}): Promise<ImageResponse> {
  const [crest, photo] = await Promise.all([
    readFile(publicFile("brand/royal-crest.svg"), "base64").catch(() => null),
    bottle(imagePath),
  ]);
  const long = headline.join(" ").length > 28;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F8F8F6", color: INK }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 48px 64px 72px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {crest ? <img src={`data:image/svg+xml;base64,${crest}`} width={56} height={71} alt="" /> : null}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 34, letterSpacing: 6, lineHeight: 1 }}>ROYAL</span>
              <span style={{ fontSize: 14, letterSpacing: 8, marginTop: 8, color: MUTED }}>IMPORTS</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {headline.map((line) => (
              <span key={line} style={{ fontSize: long ? 56 : 64, lineHeight: 1.08, letterSpacing: -2 }}>{line}</span>
            ))}
            {subline ? <span style={{ fontSize: 30, marginTop: 20, color: MUTED }}>{subline}</span> : null}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, color: MUTED }}>
            <div style={{ width: 48, height: 2, background: GOLD }} />
            <span>{footer}</span>
          </div>
        </div>
        {photo ? (
          <div style={{ width: 400, display: "flex", alignItems: "center", justifyContent: "center", background: photo.surface }}>
            <img src={photo.src} height={560} style={{ objectFit: "contain" }} alt="" />
          </div>
        ) : null}
      </div>
    ),
    OG_SIZE,
  );
}
