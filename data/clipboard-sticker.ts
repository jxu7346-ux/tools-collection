import type { FestivalSticker } from "./stickers";

export function svgStringToPngBlob(svgString: string, size = 512): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error("Canvas 2D context unavailable"));
        return;
      }
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      canvas.toBlob((blob) => {
        URL.revokeObjectURL(url);
        if (blob) resolve(blob);
        else reject(new Error("SVG to PNG conversion failed"));
      }, "image/png");
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("SVG image load failed"));
    };

    img.src = url;
  });
}

export async function fetchImageAsPngBlob(imageUrl: string): Promise<Blob> {
  const response = await fetch(imageUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to fetch sticker image (${response.status})`);
  }
  const sourceBlob = await response.blob();
  if (sourceBlob.type === "image/png") {
    return sourceBlob;
  }

  const bitmap = await createImageBitmap(sourceBlob);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Canvas 2D context unavailable");
  }
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob((pngBlob) => {
      if (pngBlob) resolve(pngBlob);
      else reject(new Error("Image to PNG conversion failed"));
    }, "image/png");
  });
}

export function canCopyImageToClipboard(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    Boolean(navigator.clipboard?.write) &&
    typeof ClipboardItem !== "undefined"
  );
}

export async function copyStickerImageToClipboard(sticker: FestivalSticker): Promise<void> {
  if (!canCopyImageToClipboard()) {
    throw new Error("此瀏覽器不支援直接複製圖片到剪貼簿");
  }

  const blobPromise = sticker.imageUrl
    ? fetchImageAsPngBlob(sticker.imageUrl)
    : svgStringToPngBlob(sticker.svg);

  await navigator.clipboard.write([
    new ClipboardItem({
      "image/png": blobPromise,
    }),
  ]);
}

export async function copyStickerCaption(caption: string): Promise<void> {
  if (!navigator.clipboard?.writeText) {
    throw new Error("此瀏覽器不支援複製文字");
  }
  await navigator.clipboard.writeText(caption);
}

export async function downloadStickerPng(sticker: FestivalSticker): Promise<void> {
  const blob = sticker.imageUrl
    ? await fetchImageAsPngBlob(sticker.imageUrl)
    : await svgStringToPngBlob(sticker.svg);

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${sticker.title}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}