'use client';

import React from 'react';

interface HorizontalImageDimensionsProps {
  imageWidth: number;
  imageHeight: number;
  onWidthChange: (width: number) => void;
  onHeightChange: (height: number) => void;
}

const HorizontalImageDimensions: React.FC<HorizontalImageDimensionsProps> = ({
  imageWidth,
  imageHeight,
  onWidthChange,
  onHeightChange
}) => {
  const widthPresets = [150, 250, 350, 450, 600];
  const heightPresets = [150, 250, 350, 450, 600];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-6">
        {/* Width Control */}
        <div className="space-y-3">
          <h3>Width</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Width</span>
              <span className="font-medium text-gray-900">{imageWidth}px</span>
            </div>
            <input
              type="range"
              min="150"
              max="600"
              value={imageWidth}
              onChange={(e) => onWidthChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex gap-1 justify-center flex-wrap">
              {widthPresets.map((width) => (
                <button
                  key={width}
                  onClick={() => onWidthChange(width)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    imageWidth === width
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {width}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Height Control */}
        <div className="space-y-3">
          <h3>Height</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Height</span>
              <span className="font-medium text-gray-900">{imageHeight}px</span>
            </div>
            <input
              type="range"
              min="150"
              max="600"
              value={imageHeight}
              onChange={(e) => onHeightChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex gap-1 justify-center flex-wrap">
              {heightPresets.map((height) => (
                <button
                  key={height}
                  onClick={() => onHeightChange(height)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    imageHeight === height
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {height}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalImageDimensions;
