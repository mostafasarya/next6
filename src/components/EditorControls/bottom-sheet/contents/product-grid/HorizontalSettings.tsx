'use client';

import React from 'react';

interface HorizontalSettingsProps {
  maxProducts: number;
  showLoadMore: boolean;
  onMaxProductsChange: (value: number) => void;
  onShowLoadMoreChange: (value: boolean) => void;
}

const HorizontalSettings: React.FC<HorizontalSettingsProps> = ({ 
  maxProducts,
  showLoadMore,
  onMaxProductsChange,
  onShowLoadMoreChange
}) => {
  const presetValues = [4, 8, 12, 16, 20];

  return (
    <div className="space-y-6">
      {/* Max Products */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-sm font-medium text-gray-900">Maximum Products</h3>
          <span className="text-xs text-gray-500">{maxProducts} products</span>
        </div>
        
        {/* Slider */}
        <div className="px-4">
          <input
            type="range"
            min="2"
            max="20"
            value={maxProducts}
            onChange={(e) => onMaxProductsChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>2</span>
            <span>20</span>
          </div>
        </div>

        {/* Preset buttons */}
        <div className="flex gap-2 justify-center flex-wrap">
          {presetValues.map((count) => (
            <button
              key={count}
              onClick={() => onMaxProductsChange(count)}
              className={`px-3 py-2 rounded-lg border transition-all text-sm ${
                maxProducts === count
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {count}
            </button>
          ))}
        </div>
      </div>

      {/* Load More Toggle */}
      <div className="space-y-3">
        <h3>Load More Button</h3>
        <div className="flex justify-center">
          <label className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50">
            <input
              type="checkbox"
              checked={showLoadMore}
              onChange={(e) => onShowLoadMoreChange(e.target.checked)}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <div className="text-center">
              <div className="text-sm font-medium">Show "Load More"</div>
              <div className="text-xs text-gray-500">Enable pagination</div>
            </div>
          </label>
        </div>
      </div>

      {/* Performance Tips */}
      <div className="bg-blue-50 rounded-xl p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2 text-center">💡 Performance Tips</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Fewer products = faster loading</li>
          <li>• Use "Load More" for better UX</li>
          <li>• Grid layout is most responsive</li>
          <li>• Optimize images for web</li>
        </ul>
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

export default HorizontalSettings;
