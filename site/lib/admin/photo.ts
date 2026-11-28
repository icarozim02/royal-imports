// Foto do celular (até 12 MB, 24 MP) vira JPEG de no máximo 1600 px antes de subir:
// cabe no limite do envio e o servidor ainda converte para WebP e tira o EXIF/GPS.
export const MAX_SIDE = 1600;
export const MAX_SOURCE_BYTES = 12 * 1024 * 1024;
export const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;
export const MAX_SOURCE_PIXELS = 24_000_000;

export function targetSize(w: number, h: number, max = MAX_SIDE): { w: number; h: number } {
  const scale = Math.min(1, max / Math.max(w, h));
  return { w: Math.round(w * scale), h: Math.round(h * scale) };
}

export async function shrinkPhoto(file: File): Promise<File> {
  if (file.size > MAX_SOURCE_BYTES) throw new Error("A foto original deve ter até 12 MB.");
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("Não consegui ler essa foto. Tente tirar de novo.");
  }
  try {
    if (bitmap.width * bitmap.height > MAX_SOURCE_PIXELS) throw new Error("A foto deve ter até 24 megapixels.");
    const { w, h } = targetSize(bitmap.width, bitmap.height);
    if (w === bitmap.width && file.size <= MAX_UPLOAD_BYTES && /^image\/(jpeg|png|webp)$/.test(file.type)) return file;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.85));
    if (!blob) throw new Error("Não consegui ler essa foto. Tente tirar de novo.");
    if (blob.size > MAX_UPLOAD_BYTES) throw new Error("A foto processada ficou acima de 3 MB. Tente outra foto.");
    return new File([blob], "foto.jpg", { type: "image/jpeg" });
  } finally {
    bitmap.close();
  }
}
