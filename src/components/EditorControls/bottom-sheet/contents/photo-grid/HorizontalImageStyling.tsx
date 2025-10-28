'use client';

import React from 'react';

interface HorizontalImageStylingProps {
  imageSpacing: number;
  borderRadius: number;
  onSpacingChange: (spacing: number) => void;
  onBorderRadiusChange: (radius: number) => void;
}

const HorizontalImageStyling: React.FC<HorizontalImageStylingProps> = ({
  imageSpacing,
  borderRadius,
  onSpacingChange,
  onBorderRadiusChange
}) => {
  const spacingPresets = [0, 5, 10, 20, 30, 40];
  const radiusPresets = [0, 4, 8, 12, 16, 24];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-6">
        {/* Spacing Control */}
        <div className="space-y-3">
          <h3>Spacing</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Spacing</span>
              <span className="font-medium text-gray-900">{imageSpacing}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={imageSpacing}
              onChange={(e) => onSpacingChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex gap-1 justify-center flex-wrap">
              {spacingPresets.map((spacing) => (
                <button
                  key={spacing}
                  onClick={() => onSpacingChange(spacing)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    imageSpacing === spacing
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {spacing}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Border Radius Control */}
        <div className="space-y-3">
          <h3>Radius</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Radius</span>
              <span className="font-medium text-gray-900">{borderRadius}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              value={borderRadius}
              onChange={(e) => onBorderRadiusChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex gap-1 justify-center flex-wrap">
              {radiusPresets.map((radius) => (
                <button
                  key={radius}
                  onClick={() => onBorderRadiusChange(radius)}
                  className={`px-2 py-1 rounded text-xs border transition-all ${
                    borderRadius === radius
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {radius}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalImageStyling;
