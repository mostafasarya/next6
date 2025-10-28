'use client';

import React from 'react';

interface HorizontalSpacingProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
}

const HorizontalSpacing: React.FC<HorizontalSpacingProps> = ({ 
  value, 
  onChange, 
  min = 0, 
  max = 50,
  label
}) => {
  const presetValues = [0, 10, 20, 30, 40];

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-sm font-medium text-gray-900">{label}</h3>
        <span className="text-xs text-gray-500">{value}px</span>
      </div>
      
      {/* Slider */}
      <div className="px-4">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>{min}px</span>
          <span>{max}px</span>
        </div>
      </div>

      {/* Preset buttons */}
      <div className="flex gap-2 justify-center flex-wrap">
        {presetValues.map((spacing) => (
          <button
            key={spacing}
            onClick={() => onChange(spacing)}
            className={`px-3 py-2 rounded-lg border transition-all text-sm ${
              value === spacing
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            {spacing}px
          </button>
        ))}
      </div>

      {/* Visual Preview */}
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="text-xs text-gray-600 mb-2 text-center">Preview:</div>
        <div 
          className="flex justify-center"
          style={{ gap: `${Math.min(value, 20)}px` }}
        >
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="w-8 h-8 bg-blue-200 rounded"
            />
          ))}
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

export default HorizontalSpacing;
