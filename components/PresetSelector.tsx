'use client';

import React from 'react';

export type InstagramPreset = 'square' | 'portrait' | 'landscape';

interface PresetSelectorProps {
  selected: InstagramPreset;
  onChange: (preset: InstagramPreset) => void;
}

const presets = [
  { id: 'square' as const, label: 'Square', ratio: '1:1', size: '1080x1080' },
  { id: 'portrait' as const, label: 'Portrait', ratio: '4:5', size: '1080x1350' },
  { id: 'landscape' as const, label: 'Landscape', ratio: '16:9', size: '1080x608' },
];

export const PresetSelector: React.FC<PresetSelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Instagram Preset
      </label>
      <div className="grid grid-cols-3 gap-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => onChange(preset.id)}
            className={`
              flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all
              ${
                selected === preset.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 dark:border-blue-400'
                  : 'border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-600'
              }
            `}
          >
            <div
              className={`
                bg-gray-300 dark:bg-gray-600 rounded
                ${preset.id === 'square' ? 'w-12 h-12' : ''}
                ${preset.id === 'portrait' ? 'w-10 h-12' : ''}
                ${preset.id === 'landscape' ? 'w-12 h-7' : ''}
              `}
            />
            <div className="text-center">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {preset.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {preset.ratio}
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500">
                {preset.size}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
