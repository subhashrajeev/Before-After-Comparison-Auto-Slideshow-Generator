'use client';

import React, { useState, useEffect } from 'react';
import { ImageUploader } from '@/components/ImageUploader';
import { InteractiveSlider } from '@/components/InteractiveSlider';
import { PresetSelector, InstagramPreset } from '@/components/PresetSelector';
import { ExportPanel } from '@/components/ExportPanel';

export default function Home() {
  const [beforeImage, setBeforeImage] = useState<File | null>(null);
  const [afterImage, setAfterImage] = useState<File | null>(null);
  const [watermark, setWatermark] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);

  const [beforePreview, setBeforePreview] = useState<string>('');
  const [afterPreview, setAfterPreview] = useState<string>('');
  const [watermarkPreview, setWatermarkPreview] = useState<string>('');

  const [text, setText] = useState<string>('');
  const [preset, setPreset] = useState<InstagramPreset>('square');

  // Create preview URLs when files are selected
  useEffect(() => {
    if (beforeImage) {
      const url = URL.createObjectURL(beforeImage);
      setBeforePreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [beforeImage]);

  useEffect(() => {
    if (afterImage) {
      const url = URL.createObjectURL(afterImage);
      setAfterPreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [afterImage]);

  useEffect(() => {
    if (watermark) {
      const url = URL.createObjectURL(watermark);
      setWatermarkPreview(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [watermark]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Before/After Comparison & Slideshow Generator
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Create stunning before/after comparisons and animated videos with watermarks and text overlays
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Uploads */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                Upload Images
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ImageUploader
                  label="Before Image"
                  onImageSelect={setBeforeImage}
                  preview={beforePreview}
                />
                <ImageUploader
                  label="After Image"
                  onImageSelect={setAfterImage}
                  preview={afterPreview}
                />
              </div>
            </div>

            {/* Interactive Slider Preview */}
            {beforePreview && afterPreview && (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <InteractiveSlider
                  beforeImage={beforePreview}
                  afterImage={afterPreview}
                  width={800}
                  height={500}
                />
              </div>
            )}

            {/* Settings */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                Customization
              </h2>

              {/* Preset Selection */}
              <PresetSelector selected={preset} onChange={setPreset} />

              {/* Text Overlay */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Text Overlay (Optional)
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Enter project name or description"
                  maxLength={50}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {text.length}/50 characters
                </p>
              </div>

              {/* Watermark Upload */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ImageUploader
                  label="Logo/Watermark (Optional)"
                  onImageSelect={setWatermark}
                  preview={watermarkPreview}
                />

                {/* Audio Upload */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Background Audio (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 hover:border-blue-500 dark:hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setAudioFile(file);
                      }}
                      className="w-full text-sm text-gray-600 dark:text-gray-400
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-md file:border-0
                        file:text-sm file:font-semibold
                        file:bg-blue-50 file:text-blue-700
                        dark:file:bg-blue-900/30 dark:file:text-blue-400
                        hover:file:bg-blue-100 dark:hover:file:bg-blue-900/50
                        cursor-pointer"
                    />
                    {audioFile && (
                      <p className="mt-2 text-xs text-green-600 dark:text-green-400">
                        Selected: {audioFile.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Export Panel */}
          <div className="lg:col-span-1">
            <ExportPanel
              beforeImage={beforeImage}
              afterImage={afterImage}
              watermark={watermark}
              text={text}
              preset={preset}
              audioFile={audioFile}
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Interactive Slider</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Drag to compare before and after images</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Video Export</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Generate MP4 videos with smooth transitions</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Instagram Presets</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Square, portrait, and landscape formats</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Watermarks</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add your logo with transparency</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Text Overlay</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add custom text to your videos</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Background Audio</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add music to your videos</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 shadow-md mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-600 dark:text-gray-400 text-sm">
            Built with Next.js, TypeScript, TailwindCSS, and FFmpeg.wasm
          </p>
        </div>
      </footer>
    </div>
  );
}
