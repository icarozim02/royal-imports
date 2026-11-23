import "server-only";
import sharp from "sharp";

export const MAX_IMAGE_BYTES = 12 * 1024 * 1024;
const MAX_PIXELS = 24_000_000;

export async function normalizeProductImage(input: Buffer) {
  if (!input.length || input.length > MAX_IMAGE_BYTES) throw new Error("A foto deve ter até 12 MB.");
  const png = input.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const jpeg = input[0] === 255 && input[1] === 216 && input[2] === 255;
  const webp = input.toString("ascii", 0, 4) === "RIFF" && input.toString("ascii", 8, 12) === "WEBP";
  if (!png && !jpeg && !webp) throw new Error("Use uma foto JPG, PNG ou WebP.");
  try {
    const pipeline = sharp(input, { limitInputPixels: MAX_PIXELS, failOn: "warning" });
    const meta = await pipeline.metadata();
    if (!meta.width || !meta.height || (meta.pages ?? 1) > 1 || !["jpeg", "png", "webp"].includes(meta.format ?? "")) throw new Error("Unsupported image");
    // autoOrient before stripping metadata; default output discards EXIF/GPS.
    const { data, info } = await pipeline.autoOrient().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).webp({ quality: 85 }).toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height, mime: "image/webp" as const };
  } catch {
    throw new Error("Não consegui ler essa foto. Use JPG, PNG ou WebP de até 24 megapixels.");
  }
}
