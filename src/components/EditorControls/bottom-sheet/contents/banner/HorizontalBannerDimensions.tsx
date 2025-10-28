'use client';

import React from 'react';

interface HorizontalBannerDimensionsProps {
  height: number;
  width: number;
  borderRadius: number;
  onHeightChange: (value: number) => void;
  onWidthChange: (value: number) => void;
  onBorderRadiusChange: (value: number) => void;
}

const HorizontalBannerDimensions: React.FC<HorizontalBannerDimensionsProps> = ({ 
  height,
  width,
  borderRadius,
  onHeightChange,
  onWidthChange,
  onBorderRadiusChange
}) => {
  const heightPresets = [300, 400, 500, 600, 800];
  const widthPresets = [50, 75, 90, 100];
  const radiusPresets = [0, 8, 12, 16, 24];

  return (
    <div className="space-y-4">
      {/* All Controls in Horizontal Layout */}
      <div className="grid grid-cols-3 gap-4">
        {/* Height Control */}
        <div className="space-y-3">
          <div className="text-center">
            <h3 className="text-sm font-medium text-gray-900">Height</h3>
            <span className="text-xs text-gray-500">{height}px</span>
          </div>
          
          {/* Height Slider */}
          <div className="px-2">
            <input
              type="range"
              min="200"
              max="1200"
              value={height}
              onChange={(e) => onHeightChange(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>200</span>
              <span>1200</span>
            </div>
          </div>

          {/* Height Presets */}
          <div className="flex gap-1 justify-center flex-wrap">
            {heightPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => onHeightChange(preset)}
                className={`px-2 py-1 rounded border transition-all text-xs ${
                  height === preset
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Width Control */}
        <div className="space-y-3">
          <div className="text-center">
            <h3 className="text-sm font-medium text-gray-900">Width</h3>
            <span className="text-xs text-gray-500">{width}%</span>
          </div>
          
          {/* Width Slider */}
          <div className="px-2">
            <input
              type="range"
              min="30"
              max="100"
              value={width}
              onChange={(e) => onWidthChange(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>30%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Width Presets */}
          <div className="flex gap-1 justify-center flex-wrap">
            {widthPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => onWidthChange(preset)}
                className={`px-2 py-1 rounded border transition-all text-xs ${
                  width === preset
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>

        {/* Border Radius Control */}
        <div className="space-y-3">
          <div className="text-center">
            <h3 className="text-sm font-medium text-gray-900">Radius</h3>
            <span className="text-xs text-gray-500">{borderRadius}px</span>
          </div>
          
          {/* Radius Slider */}
          <div className="px-2">
            <input
              type="range"
              min="0"
              max="30"
              value={borderRadius}
              onChange={(e) => onBorderRadiusChange(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0</span>
              <span>30</span>
            </div>
          </div>

          {/* Radius Presets */}
          <div className="flex gap-1 justify-center flex-wrap">
            {radiusPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => onBorderRadiusChange(preset)}
                className={`px-2 py-1 rounded border transition-all text-xs ${
                  borderRadius === preset
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default HorizontalBannerDimensions;
