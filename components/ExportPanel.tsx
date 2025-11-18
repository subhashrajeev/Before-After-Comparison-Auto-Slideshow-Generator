'use client';

import React, { useState } from 'react';
import { InstagramPreset } from './PresetSelector';
import { generateVideo, generateVideoWithAudio } from '@/lib/videoGenerator';
import { downloadBlob } from '@/lib/canvasUtils';

interface ExportPanelProps {
  beforeImage: File | null;
  afterImage: File | null;
  watermark: File | null;
  text: string;
  preset: InstagramPreset;
  audioFile: File | null;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({
  beforeImage,
  afterImage,
  watermark,
  text,
  preset,
  audioFile,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(10);
  const [fps, setFps] = useState(30);

  const canExport = beforeImage && afterImage;

  const handleExportVideo = async () => {
    if (!beforeImage || !afterImage) return;

    setIsGenerating(true);
    setProgress(0);

    try {
      const videoBlob = audioFile
        ? await generateVideoWithAudio(
            {
              beforeImage,
              afterImage,
              watermark: watermark || undefined,
              text: text || undefined,
              preset,
              duration,
              fps,
              onProgress: setProgress,
            },
            audioFile
          )
        : await generateVideo({
            beforeImage,
            afterImage,
            watermark: watermark || undefined,
            text: text || undefined,
            preset,
            duration,
            fps,
            onProgress: setProgress,
          });

      downloadBlob(videoBlob, `before-after-${preset}-${Date.now()}.mp4`);
    } catch (error) {
      console.error('Error generating video:', error);
      alert('Failed to generate video. Please try again.');
    } finally {
      setIsGenerating(false);
      setProgress(0);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
        Export Settings
      </h2>

      {/* Duration Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Duration: {duration}s
        </label>
        <input
          type="range"
          min="5"
          max="15"
          step="1"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          disabled={isGenerating}
        />
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>5s</span>
          <span>15s</span>
        </div>
      </div>

      {/* FPS Control */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          FPS: {fps}
        </label>
        <select
          value={fps}
          onChange={(e) => setFps(Number(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          disabled={isGenerating}
        >
          <option value={24}>24 FPS</option>
          <option value={30}>30 FPS</option>
          <option value={60}>60 FPS</option>
        </select>
      </div>

      {/* Export Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleExportVideo}
          disabled={!canExport || isGenerating}
          className={`
            w-full px-6 py-3 rounded-lg font-semibold text-white transition-colors
            ${
              canExport && !isGenerating
                ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                : 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
            }
          `}
        >
          {isGenerating ? 'Generating Video...' : 'Export as MP4 Video'}
        </button>

        {!canExport && (
          <p className="text-sm text-red-600 dark:text-red-400 text-center">
            Please upload both before and after images to export
          </p>
        )}
      </div>

      {/* Progress Bar */}
      {isGenerating && (
        <div className="space-y-2">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-blue-600 dark:bg-blue-500 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            {Math.round(progress)}% - This may take a minute...
          </p>
        </div>
      )}

      {/* Export Info */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
          Export Details
        </h3>
        <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
          <li>Format: MP4 (H.264)</li>
          <li>Preset: {preset.charAt(0).toUpperCase() + preset.slice(1)}</li>
          <li>Duration: {duration} seconds</li>
          <li>Frame Rate: {fps} FPS</li>
          {text && <li>Text Overlay: Yes</li>}
          {watermark && <li>Watermark: Yes</li>}
          {audioFile && <li>Audio: Custom</li>}
        </ul>
      </div>
    </div>
  );
};
