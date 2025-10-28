'use client';

import React from 'react';

interface HorizontalPhotoSettingsProps {
  showCaptions: boolean;
  maxPhotos: number;
  onShowCaptionsChange: (show: boolean) => void;
  onMaxPhotosChange: (max: number) => void;
}

const HorizontalPhotoSettings: React.FC<HorizontalPhotoSettingsProps> = ({
  showCaptions,
  maxPhotos,
  onShowCaptionsChange,
  onMaxPhotosChange
}) => {
  const maxPhotosPresets = [4, 8, 12, 16, 20];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-6">
        {/* Show Captions Toggle */}
        <div className="space-y-3">
          <h3>Captions</h3>
          <div className="flex justify-center">
            <label className="flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50">
              <input
                type="checkbox"
                checked={showCaptions}
                onChange={(e) => onShowCaptionsChange(e.target.checked)}
                className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="font-medium text-gray-900">Show Captions</span>
            </label>
          </div>
        </div>

        {/* Max Photos Control */}
        <div className="space-y-3">
          <h3>Max Photos</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Maximum</span>
              <span className="font-medium text-gray-900">{maxPhotos}</span>
            </div>
            <input
              type="range"
              min="4"
              max="20"
              value={maxPhotos}
              onChange={(e) => onMaxPhotosChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex gap-1 justify-center flex-wrap">
              {maxPhotosPresets.map((max) => (
                <button
                  key={max}
                  onClick={() => onMaxPhotosChange(max)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    maxPhotos === max
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {max}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalPhotoSettings;
