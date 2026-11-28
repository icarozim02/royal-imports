import { expect, it } from "vitest";
import sharp from "sharp";
import { MAX_IMAGE_BYTES, normalizeProductImage } from "../../lib/images/normalize";

it("rejects executable, forged and oversized files before upload", async () => {
  await expect(normalizeProductImage(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>bad()</script></svg>'))).rejects.toThrow(/JPG, PNG ou WebP/);
  await expect(normalizeProductImage(Buffer.from([255, 216, 255, 0, 0]))).rejects.toThrow(/Não consegui/);
  expect(MAX_IMAGE_BYTES).toBe(3 * 1024 * 1024);
  await expect(normalizeProductImage(Buffer.alloc(MAX_IMAGE_BYTES + 1))).rejects.toThrow(/3 MB/);
});

it("reencodes, strips metadata and scales proportionally without enlarging", async () => {
  const input = await sharp({ create: { width: 2000, height: 1000, channels: 3, background: "white" } }).jpeg().withMetadata().toBuffer();
  const out = await normalizeProductImage(input);
  expect([out.width, out.height, out.mime]).toEqual([1600, 800, "image/webp"]);
  const meta = await sharp(out.data).metadata();
  expect(meta.exif).toBeUndefined();
  expect(meta.icc).toBeUndefined();
  const small = await sharp({ create: { width: 80, height: 100, channels: 3, background: "white" } }).png().toBuffer();
  const result = await normalizeProductImage(small);
  expect([result.width, result.height]).toEqual([80, 100]);
});
