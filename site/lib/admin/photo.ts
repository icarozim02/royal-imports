// Foto do celular (até 12 MB, 4000 px) vira JPEG de no máximo 1600 px antes de subir:
// cabe no limite do envio e o servidor ainda converte para WebP e tira o EXIF/GPS.
export const MAX_SIDE = 1600;

export function targetSize(w: number, h: number, max = MAX_SIDE): { w: number; h: number } {
  const scale = Math.min(1, max / Math.max(w, h));
  return { w: Math.round(w * scale), h: Math.round(h * scale) };
}

export async function shrinkPhoto(file: File): Promise<File> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("Não consegui ler essa foto. Tente tirar de novo.");
  }
  const { w, h } = targetSize(bitmap.width, bitmap.height);
  if (w === bitmap.width && file.size < 3_000_000 && /^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.9));
  if (!blob) throw new Error("Não consegui ler essa foto. Tente tirar de novo.");
  return new File([blob], "foto.jpg", { type: "image/jpeg" });
}
