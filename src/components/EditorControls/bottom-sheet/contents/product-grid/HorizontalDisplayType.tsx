'use client';

import React from 'react';
import { HiViewGrid, HiViewList, HiCollection } from 'react-icons/hi';

interface HorizontalDisplayTypeProps {
  value: 'grid' | 'horizontal';
  onChange: (value: 'grid' | 'horizontal') => void;
}

const HorizontalDisplayType: React.FC<HorizontalDisplayTypeProps> = ({ value, onChange }) => {
  const options = [
    {
      value: 'grid' as const,
      label: 'Grid',
      icon: <HiViewGrid className="w-5 h-5" />,
      description: 'Grid layout'
    },
    {
      value: 'horizontal' as const,
      label: 'Horizontal',
      icon: <HiViewList className="w-5 h-5" />,
      description: 'Horizontal scroll'
    }
  ];

  return (
    <div className="space-y-3">
      <h3>Display Type</h3>
      <div className="flex gap-3 justify-center">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all min-w-[100px] ${
              value === option.value
                ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-md'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className={`${
              value === option.value ? 'text-blue-600' : 'text-gray-400'
            }`}>
              {option.icon}
            </div>
            <div className="text-center">
              <div className="font-medium text-sm">{option.label}</div>
              <div className="text-xs text-gray-500">{option.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default HorizontalDisplayType;
