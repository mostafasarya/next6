'use client';

import React from 'react';

interface HorizontalBannerAutoSlideProps {
  autoSlide: boolean;
  slideInterval: number;
  onAutoSlideChange: (value: boolean) => void;
  onSlideIntervalChange: (value: number) => void;
}

const HorizontalBannerAutoSlide: React.FC<HorizontalBannerAutoSlideProps> = ({ 
  autoSlide,
  slideInterval,
  onAutoSlideChange,
  onSlideIntervalChange
}) => {
  const intervalPresets = [2, 3, 5, 7, 10];

  return (
    <div className="space-y-4">
      {/* Horizontal Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Auto Slide Toggle */}
        <div className="space-y-3">
          <h3>Auto Slide</h3>
          <div className="flex justify-center">
            <label className="flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50">
              <input
                type="checkbox"
                checked={autoSlide}
                onChange={(e) => onAutoSlideChange(e.target.checked)}
                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div className="text-center">
                <div className="text-sm font-medium">Enable</div>
                <div className="text-xs text-gray-500">Auto-slide</div>
              </div>
            </label>
          </div>
        </div>

        {/* Slide Interval */}
        <div className="space-y-3">
          <div className="text-center">
            <h3 className="text-sm font-medium text-gray-900">Interval</h3>
            <span className="text-xs text-gray-500">{slideInterval}s</span>
          </div>
          
          {/* Interval Slider */}
          <div className="px-2">
            <input
              type="range"
              min="2"
              max="10"
              value={slideInterval}
              onChange={(e) => onSlideIntervalChange(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              disabled={!autoSlide}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>2s</span>
              <span>10s</span>
            </div>
          </div>

          {/* Interval Presets */}
          <div className="flex gap-1 justify-center flex-wrap">
            {intervalPresets.map((preset) => (
              <button
                key={preset}
                onClick={() => onSlideIntervalChange(preset)}
                disabled={!autoSlide}
                className={`px-2 py-1 rounded border transition-all text-xs ${
                  slideInterval === preset && autoSlide
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : autoSlide
                    ? 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    : 'border-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {preset}s
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Preview */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2 text-center">Preview</h4>
        <div className="flex justify-center items-center space-x-2">
          <div className="w-8 h-6 bg-blue-200 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          </div>
          {autoSlide && (
            <>
              <div className="text-xs text-gray-500">→</div>
              <div className="w-8 h-6 bg-gray-200 rounded flex items-center justify-center">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
              <div className="text-xs text-gray-500">({slideInterval}s)</div>
            </>
          )}
        </div>
        <div className="text-xs text-gray-600 text-center mt-2">
          {autoSlide ? `Slides change every ${slideInterval} seconds` : 'Manual slide control only'}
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

export default HorizontalBannerAutoSlide;
