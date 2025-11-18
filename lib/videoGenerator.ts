import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile, toBlobURL } from '@ffmpeg/util';
import { loadImage, drawImageWithOverlays, drawFadeTransition, getInstagramDimensions } from './canvasUtils';

export interface VideoOptions {
  beforeImage: File;
  afterImage: File;
  watermark?: File;
  text?: string;
  preset: 'square' | 'portrait' | 'landscape';
  duration: number; // in seconds
  fps: number;
  onProgress?: (progress: number) => void;
}

let ffmpegInstance: FFmpeg | null = null;

/**
 * Load FFmpeg instance
 */
export const loadFFmpeg = async (onProgress?: (progress: number) => void): Promise<FFmpeg> => {
  if (ffmpegInstance && ffmpegInstance.loaded) {
    return ffmpegInstance;
  }

  const ffmpeg = new FFmpeg();

  // Set up logging and progress
  ffmpeg.on('log', ({ message }) => {
    console.log(message);
  });

  ffmpeg.on('progress', ({ progress }) => {
    onProgress?.(progress * 100);
  });

  // Load FFmpeg
  const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm'),
  });

  ffmpegInstance = ffmpeg;
  return ffmpeg;
};

/**
 * Generate video from before/after images
 */
export const generateVideo = async (options: VideoOptions): Promise<Blob> => {
  const { beforeImage, afterImage, watermark, text, preset, duration, fps, onProgress } = options;

  onProgress?.(0);

  // Load images
  const [beforeImg, afterImg, watermarkImg] = await Promise.all([
    loadImage(beforeImage),
    loadImage(afterImage),
    watermark ? loadImage(watermark) : Promise.resolve(undefined),
  ]);

  onProgress?.(10);

  const dimensions = getInstagramDimensions(preset);
  const canvas = document.createElement('canvas');
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  // Calculate frames
  const totalFrames = Math.floor(duration * fps);
  const frames: Blob[] = [];

  // Generate frames
  for (let i = 0; i < totalFrames; i++) {
    const progress = i / totalFrames;

    // Timeline:
    // 0-40%: Show before image
    // 40-50%: Fade transition
    // 50-90%: Show after image
    // 90-100%: Fade back to before
    if (progress < 0.4) {
      // Show before image
      drawImageWithOverlays(canvas, beforeImg, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    } else if (progress < 0.5) {
      // Fade to after
      const fadeProgress = (progress - 0.4) / 0.1;
      drawFadeTransition(canvas, beforeImg, afterImg, fadeProgress, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    } else if (progress < 0.9) {
      // Show after image
      drawImageWithOverlays(canvas, afterImg, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    } else {
      // Fade back to before
      const fadeProgress = (progress - 0.9) / 0.1;
      drawFadeTransition(canvas, afterImg, beforeImg, fadeProgress, {
        width: dimensions.width,
        height: dimensions.height,
        watermark: watermarkImg,
        text,
      });
    }

    // Convert frame to blob
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to create blob'));
      }, 'image/png');
    });

    frames.push(blob);

    // Update progress
    onProgress?.(10 + (i / totalFrames) * 40);
  }

  onProgress?.(50);

  // Load FFmpeg
  const ffmpeg = await loadFFmpeg((p) => {
    onProgress?.(50 + p * 0.5);
  });

  onProgress?.(60);

  // Write frames to FFmpeg virtual filesystem
  for (let i = 0; i < frames.length; i++) {
    const frameData = await fetchFile(frames[i]);
    await ffmpeg.writeFile(`frame${i.toString().padStart(4, '0')}.png`, frameData);
  }

  onProgress?.(70);

  // Create video from frames
  await ffmpeg.exec([
    '-framerate', fps.toString(),
    '-pattern_type', 'glob',
    '-i', 'frame*.png',
    '-c:v', 'libx264',
    '-pix_fmt', 'yuv420p',
    '-preset', 'medium',
    '-crf', '23',
    'output.mp4'
  ]);

  onProgress?.(90);

  // Read output video
  const data = await ffmpeg.readFile('output.mp4');
  const videoBlob = new Blob([data as BlobPart], { type: 'video/mp4' });

  // Clean up
  for (let i = 0; i < frames.length; i++) {
    await ffmpeg.deleteFile(`frame${i.toString().padStart(4, '0')}.png`);
  }
  await ffmpeg.deleteFile('output.mp4');

  onProgress?.(100);

  return videoBlob;
};

/**
 * Generate video with audio placeholder
 */
export const generateVideoWithAudio = async (
  options: VideoOptions,
  audioFile?: File
): Promise<Blob> => {
  const videoBlob = await generateVideo(options);

  if (!audioFile) {
    return videoBlob;
  }

  // Load FFmpeg
  const ffmpeg = await loadFFmpeg(options.onProgress);

  // Write video and audio to filesystem
  const videoData = await fetchFile(videoBlob);
  const audioData = await fetchFile(audioFile);

  await ffmpeg.writeFile('video.mp4', videoData);
  await ffmpeg.writeFile('audio.mp3', audioData);

  // Merge video and audio
  await ffmpeg.exec([
    '-i', 'video.mp4',
    '-i', 'audio.mp3',
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-shortest',
    'output.mp4'
  ]);

  // Read output
  const data = await ffmpeg.readFile('output.mp4');
  const finalBlob = new Blob([data as BlobPart], { type: 'video/mp4' });

  // Clean up
  await ffmpeg.deleteFile('video.mp4');
  await ffmpeg.deleteFile('audio.mp3');
  await ffmpeg.deleteFile('output.mp4');

  return finalBlob;
};
