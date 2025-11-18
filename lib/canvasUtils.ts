/**
 * Load an image from a File or URL
 */
export const loadImage = (source: File | string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => resolve(img);
    img.onerror = reject;

    if (typeof source === 'string') {
      img.src = source;
    } else {
      img.src = URL.createObjectURL(source);
    }
  });
};

/**
 * Resize image to fit within max dimensions while maintaining aspect ratio
 */
export const resizeImage = (
  img: HTMLImageElement,
  maxWidth: number,
  maxHeight: number
): { width: number; height: number } => {
  let width = img.width;
  let height = img.height;

  if (width > height) {
    if (width > maxWidth) {
      height = (height * maxWidth) / width;
      width = maxWidth;
    }
  } else {
    if (height > maxHeight) {
      width = (width * maxHeight) / height;
      height = maxHeight;
    }
  }

  return { width, height };
};

/**
 * Get dimensions for Instagram presets
 */
export const getInstagramDimensions = (preset: 'square' | 'portrait' | 'landscape'): { width: number; height: number } => {
  switch (preset) {
    case 'square':
      return { width: 1080, height: 1080 };
    case 'portrait':
      return { width: 1080, height: 1350 }; // 4:5 ratio
    case 'landscape':
      return { width: 1080, height: 608 }; // 16:9 ratio
  }
};

/**
 * Draw image on canvas with optional watermark and text overlay
 */
export const drawImageWithOverlays = (
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  options: {
    width: number;
    height: number;
    watermark?: HTMLImageElement;
    text?: string;
    watermarkSize?: number;
    textSize?: number;
    textColor?: string;
  }
): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = options.width;
  canvas.height = options.height;

  // Fill background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, options.width, options.height);

  // Calculate image position to center it
  const imgAspect = img.width / img.height;
  const canvasAspect = options.width / options.height;

  let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

  if (imgAspect > canvasAspect) {
    // Image is wider than canvas
    drawWidth = options.width;
    drawHeight = options.width / imgAspect;
    offsetY = (options.height - drawHeight) / 2;
  } else {
    // Image is taller than canvas
    drawHeight = options.height;
    drawWidth = options.height * imgAspect;
    offsetX = (options.width - drawWidth) / 2;
  }

  // Draw main image
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

  // Draw watermark if provided
  if (options.watermark) {
    const watermarkSize = options.watermarkSize || 80;
    const padding = 20;
    const wmAspect = options.watermark.width / options.watermark.height;
    const wmWidth = watermarkSize * wmAspect;

    ctx.globalAlpha = 0.7;
    ctx.drawImage(
      options.watermark,
      options.width - wmWidth - padding,
      options.height - watermarkSize - padding,
      wmWidth,
      watermarkSize
    );
    ctx.globalAlpha = 1.0;
  }

  // Draw text overlay if provided
  if (options.text) {
    const textSize = options.textSize || 48;
    const textColor = options.textColor || '#ffffff';

    ctx.font = `bold ${textSize}px Arial`;
    ctx.fillStyle = textColor;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';

    const textY = options.height - 30;
    ctx.strokeText(options.text, options.width / 2, textY);
    ctx.fillText(options.text, options.width / 2, textY);
  }
};

/**
 * Apply fade transition between two images
 */
export const drawFadeTransition = (
  canvas: HTMLCanvasElement,
  img1: HTMLImageElement,
  img2: HTMLImageElement,
  progress: number,
  options: {
    width: number;
    height: number;
    watermark?: HTMLImageElement;
    text?: string;
  }
): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = options.width;
  canvas.height = options.height;

  // Draw first image
  ctx.globalAlpha = 1 - progress;
  drawImageWithOverlays(canvas, img1, options);

  // Draw second image on top
  ctx.globalAlpha = progress;
  const tempCanvas = document.createElement('canvas');
  drawImageWithOverlays(tempCanvas, img2, { ...options, watermark: undefined, text: undefined });
  ctx.drawImage(tempCanvas, 0, 0);

  ctx.globalAlpha = 1.0;

  // Redraw overlays on top
  if (options.watermark) {
    const watermarkSize = 80;
    const padding = 20;
    const wmAspect = options.watermark.width / options.watermark.height;
    const wmWidth = watermarkSize * wmAspect;

    ctx.globalAlpha = 0.7;
    ctx.drawImage(
      options.watermark,
      options.width - wmWidth - padding,
      options.height - watermarkSize - padding,
      wmWidth,
      watermarkSize
    );
    ctx.globalAlpha = 1.0;
  }

  if (options.text) {
    const textSize = 48;
    ctx.font = `bold ${textSize}px Arial`;
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';

    const textY = options.height - 30;
    ctx.strokeText(options.text, options.width / 2, textY);
    ctx.fillText(options.text, options.width / 2, textY);
  }
};

/**
 * Convert canvas to Blob
 */
export const canvasToBlob = (canvas: HTMLCanvasElement, type: string = 'image/png'): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Failed to convert canvas to blob'));
      }
    }, type);
  });
};

/**
 * Download blob as file
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
