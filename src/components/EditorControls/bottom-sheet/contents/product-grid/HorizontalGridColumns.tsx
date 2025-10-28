'use client';

import React from 'react';

interface HorizontalGridColumnsProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  label: string;
  type: 'mobile' | 'web';
}

const HorizontalGridColumns: React.FC<HorizontalGridColumnsProps> = ({ 
  value, 
  onChange, 
  min = 1, 
  max = 6,
  label,
  type
}) => {
  const options = type === 'mobile' ? [1, 2] : [2, 3, 4, 5];

  return (
    <div className="space-y-3">
      <div className="text-center">
        <h3 className="text-sm font-medium text-gray-900">{label}</h3>
        <span className="text-xs text-gray-500">Current: {value}</span>
      </div>
      
      <div className="flex gap-2 justify-center flex-wrap">
        {options.map((cols) => (
          <button
            key={cols}
            onClick={() => onChange(cols)}
            className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl border-2 transition-all ${
              value === cols
                ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="text-lg font-bold">{cols}</div>
            <div className="text-xs">Col{cols > 1 ? 's' : ''}</div>
          </button>
        ))}
      </div>

      {/* Visual Preview */}
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="text-xs text-gray-600 mb-2 text-center">Preview:</div>
        <div 
          className="grid gap-1 mx-auto"
          style={{ 
            gridTemplateColumns: `repeat(${Math.min(value, 4)}, 1fr)`,
            maxWidth: type === 'mobile' ? '120px' : '200px'
          }}
        >
          {Array.from({ length: Math.min(value * 2, 8) }).map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-blue-200 rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalGridColumns;
