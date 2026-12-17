/** Shrinks a photo in the browser, so a 6 MB phone picture becomes a few hundred KB. */
export async function shrink(file: File, maxBytes = 880 * 1024) {
  const bitmap = await createImageBitmap(file);
  for (const [side, quality] of [[1600, 0.82], [1400, 0.72], [1100, 0.65], [800, 0.6]]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const context = canvas.getContext("2d");
    if (!context) break;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size < maxBytes) return blob;
  }
  throw new Error("Could not shrink the picture");
}

