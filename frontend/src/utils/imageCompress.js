export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function canvasToBlob(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => blob ? resolve(blob) : reject(new Error("Could not compress image.")),
      "image/jpeg",
      quality
    );
  });
}

export async function compressImage(file, maxSide = 1200, quality = 0.75) {
  if (!file || !file.type.startsWith("image/")) {
    throw new Error("Choose an image file.");
  }
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image processing is unavailable in this browser.");
    context.drawImage(bitmap, 0, 0, width, height);

    let blob = await canvasToBlob(canvas, quality);
    if (blob.size > 4 * 1024 * 1024) {
      blob = await canvasToBlob(canvas, 0.58);
    }

    const compressed = new File(
      [blob],
      "crop-photo.jpg",
      { type: "image/jpeg", lastModified: Date.now() }
    );
    return {
      file: compressed,
      previewUrl: URL.createObjectURL(compressed),
      sizeLabel: formatBytes(compressed.size),
    };
  } finally {
    bitmap.close?.();
  }
}
