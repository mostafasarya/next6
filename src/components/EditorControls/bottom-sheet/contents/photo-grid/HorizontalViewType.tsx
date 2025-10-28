'use client';

import React from 'react';
import { HiViewfinderCircle } from 'react-icons/hi2';

interface HorizontalViewTypeProps {
  viewType: 'grid' | 'horizontal';
  onChange: (viewType: 'grid' | 'horizontal') => void;
}

const HorizontalViewType: React.FC<HorizontalViewTypeProps> = ({
  viewType,
  onChange
}) => {
  const options = [
    { value: 'grid' as const, label: 'Grid', icon: <HiViewfinderCircle /> },
    { value: 'horizontal' as const, label: 'Horizontal', icon: <HiViewfinderCircle /> }
  ];

  return (
    <div className="space-y-3">
      <h3>Layout Style</h3>
      <div className="flex gap-3 justify-center">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
              viewType === option.value
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            {option.icon}
            <span className="font-medium">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HorizontalViewType;
