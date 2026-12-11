export interface CompressedImage {
  dataUrl: string;
  width: number;
  height: number;
  originalBytes: number;
  bytes: number;
}

const MAX_INPUT_BYTES = 25 * 1024 * 1024;
const TARGET_BYTES = 450 * 1024;

const dataUrlBytes = (dataUrl: string) => Math.round((dataUrl.length - dataUrl.indexOf(',') - 1) * 0.75);

/** Redimensiona y recomprime en el navegador (WebP, o JPEG si no hay soporte). */
export async function compressImage(file: File, maxSide = 1920): Promise<CompressedImage> {
  if (!file.type.startsWith('image/')) throw new Error(`"${file.name}" no es una imagen.`);
  if (file.size > MAX_INPUT_BYTES) throw new Error(`"${file.name}" supera los 25 MB.`);

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error(`No se pudo leer "${file.name}". Usa JPG, PNG o WebP.`);
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('El navegador no permite procesar imágenes.');

  let scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  let quality = 0.82;
  let dataUrl = '';

  for (let attempt = 0; attempt < 6; attempt++) {
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    ctx.fillStyle = '#0A0A0A'; // fondo para PNG transparentes si se exporta a JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrlBytes(dataUrl) <= TARGET_BYTES) break;
    quality = Math.max(0.55, quality - 0.1);
    scale *= 0.85;
  }

  bitmap.close();
  return { dataUrl, width: canvas.width, height: canvas.height, originalBytes: file.size, bytes: dataUrlBytes(dataUrl) };
}
