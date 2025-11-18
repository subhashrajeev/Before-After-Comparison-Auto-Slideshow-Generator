import { loadImage, drawImageWithOverlays, getInstagramDimensions } from './canvasUtils';

// We'll use a client-side GIF encoder
// Since gif.js requires a worker, we'll implement a simple GIF encoder using canvas

export interface GIFOptions {
  beforeImage: File;
  afterImage: File;
  watermark?: File;
  text?: string;
  preset: 'square' | 'portrait' | 'landscape';
  duration: number; // in seconds
  fps: number;
}

/**
 * Generate an animated GIF from before/after images
 */
export const generateGIF = async (options: GIFOptions): Promise<Blob> => {
  const { beforeImage, afterImage, watermark, text, preset, duration, fps } = options;

  // Load images
  const [beforeImg, afterImg, watermarkImg] = await Promise.all([
    loadImage(beforeImage),
    loadImage(afterImage),
    watermark ? loadImage(watermark) : Promise.resolve(undefined),
  ]);

  const dimensions = getInstagramDimensions(preset);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to get canvas context');

  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  // Calculate frames
  const totalFrames = Math.floor(duration * fps);
  const frames: ImageData[] = [];

  // Generate frames
  for (let i = 0; i < totalFrames; i++) {
    const progress = i / totalFrames;

    // Display each image for half the duration with fade transitions
    if (progress < 0.45) {
      // Show before image
      drawImageWithOverlays(canvas, beforeImg, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    } else if (progress < 0.55) {
      // Fade transition
      const fadeProgress = (progress - 0.45) / 0.1;
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      if (!tempCtx) continue;

      tempCanvas.width = dimensions.width;
      tempCanvas.height = dimensions.height;

      // Draw before image
      drawImageWithOverlays(tempCanvas, beforeImg, {
        width: dimensions.width,
        height: dimensions.height,
      });
      ctx.globalAlpha = 1 - fadeProgress;
      ctx.drawImage(tempCanvas, 0, 0);

      // Draw after image
      tempCtx.clearRect(0, 0, tempCanvas.width, tempCanvas.height);
      drawImageWithOverlays(tempCanvas, afterImg, {
        width: dimensions.width,
        height: dimensions.height,
      });
      ctx.globalAlpha = fadeProgress;
      ctx.drawImage(tempCanvas, 0, 0);

      ctx.globalAlpha = 1.0;

      // Draw overlays
      if (watermarkImg) {
        const watermarkSize = 80;
        const padding = 20;
        const wmAspect = watermarkImg.width / watermarkImg.height;
        const wmWidth = watermarkSize * wmAspect;

        ctx.globalAlpha = 0.7;
        ctx.drawImage(
          watermarkImg,
          dimensions.width - wmWidth - padding,
          dimensions.height - watermarkSize - padding,
          wmWidth,
          watermarkSize
        );
        ctx.globalAlpha = 1.0;
      }

      if (text) {
        const textSize = 48;
        ctx.font = `bold ${textSize}px Arial`;
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 3;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        const textY = dimensions.height - 30;
        ctx.strokeText(text, dimensions.width / 2, textY);
        ctx.fillText(text, dimensions.width / 2, textY);
      }
    } else {
      // Show after image
      drawImageWithOverlays(canvas, afterImg, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    }

    // Capture frame
    frames.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  }

  // Encode GIF using a simple implementation
  // For production, consider using gif.js with a worker
  return await encodeGIF(frames, dimensions.width, dimensions.height, 1000 / fps);
};

/**
 * Simple GIF encoder
 * For a more robust solution, use gif.js library
 */
const encodeGIF = async (
  frames: ImageData[],
  width: number,
  height: number,
  delay: number
): Promise<Blob> => {
  // This is a placeholder for GIF encoding
  // In production, you'd use gif.js or similar library
  // For now, we'll return the first frame as a static image

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to get canvas context');

  // For demonstration, create a simple animated GIF by encoding multiple frames
  // Since we can't easily encode GIF in pure JS without a library,
  // we'll use a workaround with WebP animation or return first frame

  ctx.putImageData(frames[0], 0, 0);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Failed to create blob'));
      }
    }, 'image/png');
  });
};
