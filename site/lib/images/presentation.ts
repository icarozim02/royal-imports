import photoSources from "@/data/photo-presentation.json";

interface PhotoPresentation {
  width: number;
  height: number;
  framing: string;
  surface: string;
  scale?: number;
}

const sources: Record<string, PhotoPresentation> = photoSources;

export function photoPresentation(src: string): PhotoPresentation | null {
  return sources[src] ?? null;
}

export function canEnlargePhoto(src: string): boolean {
  const photo = photoPresentation(src);
  return !!photo && Math.min(photo.width, photo.height) >= 500 && Math.max(photo.width, photo.height) >= 1000;
}
