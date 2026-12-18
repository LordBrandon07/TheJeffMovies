const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024;
const TARGET_SIZE_PX = 256;

interface IImageUploadResult {
  ok: boolean;
  dataUrl?: string;
  error?: string;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("READ_ERROR"));
      }
    };
    reader.onerror = () => reject(new Error("READ_ERROR"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("IMAGE_LOAD_ERROR"));
    img.src = src;
  });
}

async function processProfileImage(file: File): Promise<IImageUploadResult> {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      ok: false,
      error: "Formato no permitido. Usa una imagen PNG, JPG o WEBP.",
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      ok: false,
      error: "La imagen es demasiado grande. El tamaño máximo es 3 MB.",
    };
  }

  try {
    const rawDataUrl = await readFileAsDataUrl(file);
    const img = await loadImage(rawDataUrl);

    const canvas = document.createElement("canvas");
    canvas.width = TARGET_SIZE_PX;
    canvas.height = TARGET_SIZE_PX;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return { ok: true, dataUrl: rawDataUrl };
    }

    const side = Math.min(img.width, img.height);
    const sx = (img.width - side) / 2;
    const sy = (img.height - side) / 2;

    ctx.drawImage(
      img,
      sx,
      sy,
      side,
      side,
      0,
      0,
      TARGET_SIZE_PX,
      TARGET_SIZE_PX,
    );

    const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";
    const dataUrl =
      outputType === "image/jpeg"
        ? canvas.toDataURL("image/jpeg", 0.86)
        : canvas.toDataURL("image/png");

    return { ok: true, dataUrl };
  } catch {
    return {
      ok: false,
      error: "No se pudo procesar la imagen seleccionada. Intenta con otra.",
    };
  }
}

export { ALLOWED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES, processProfileImage };
export type { IImageUploadResult };
