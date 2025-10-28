'use client';

import React from 'react';

interface HorizontalGridColumnsProps {
  gridColumns: number;
  onChange: (columns: number) => void;
}

const HorizontalGridColumns: React.FC<HorizontalGridColumnsProps> = ({
  gridColumns,
  onChange
}) => {
  const presetColumns = [1, 2, 3, 4, 5];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-6">
        {/* Slider Control */}
        <div className="space-y-3">
          <h3>Grid Columns</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Columns</span>
              <span className="font-medium text-gray-900">{gridColumns}</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={gridColumns}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>

        {/* Preset Buttons */}
        <div className="space-y-3">
          <h3>Quick Select</h3>
          <div className="flex gap-2 justify-center flex-wrap">
            {presetColumns.map((cols) => (
              <button
                key={cols}
                onClick={() => onChange(cols)}
                className={`px-3 py-2 rounded-lg border-2 transition-all text-sm font-medium ${
                  gridColumns === cols
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {cols}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HorizontalGridColumns;
