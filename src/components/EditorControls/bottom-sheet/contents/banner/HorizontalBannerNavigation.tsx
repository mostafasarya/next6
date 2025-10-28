'use client';

import React from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';

interface HorizontalBannerNavigationProps {
  showDots: boolean;
  showArrows: boolean;
  onShowDotsChange: (value: boolean) => void;
  onShowArrowsChange: (value: boolean) => void;
}

const HorizontalBannerNavigation: React.FC<HorizontalBannerNavigationProps> = ({ 
  showDots,
  showArrows,
  onShowDotsChange,
  onShowArrowsChange
}) => {
  return (
    <div className="space-y-4">
      {/* Navigation Options in Horizontal Layout */}
      <div className="grid grid-cols-2 gap-4">
        {/* Show Dots */}
        <div className="flex flex-col items-center">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Slide Dots</h3>
          <label className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50 w-full">
            <input
              type="checkbox"
              checked={showDots}
              onChange={(e) => onShowDotsChange(e.target.checked)}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <div className="text-center">
              <div className="text-sm font-medium">Enable</div>
              <div className="text-xs text-gray-500">Navigation dots</div>
            </div>
            {/* Dots Preview */}
            <div className="flex space-x-1 mt-2">
              <div className={`w-2 h-2 rounded-full ${showDots ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
              <div className={`w-2 h-2 rounded-full ${showDots ? 'bg-gray-300' : 'bg-gray-200'}`}></div>
              <div className={`w-2 h-2 rounded-full ${showDots ? 'bg-gray-300' : 'bg-gray-200'}`}></div>
            </div>
          </label>
        </div>

        {/* Show Arrows */}
        <div className="flex flex-col items-center">
          <h3 className="text-sm font-medium text-gray-900 mb-3">Nav Arrows</h3>
          <label className="flex flex-col items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all hover:bg-gray-50 w-full">
            <input
              type="checkbox"
              checked={showArrows}
              onChange={(e) => onShowArrowsChange(e.target.checked)}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <div className="text-center">
              <div className="text-sm font-medium">Enable</div>
              <div className="text-xs text-gray-500">Prev/next arrows</div>
            </div>
            {/* Arrows Preview */}
            <div className="flex items-center space-x-2 mt-2">
              <HiChevronLeft className={`w-4 h-4 ${showArrows ? 'text-blue-500' : 'text-gray-300'}`} />
              <div className="w-6 h-4 bg-gray-200 rounded"></div>
              <HiChevronRight className={`w-4 h-4 ${showArrows ? 'text-blue-500' : 'text-gray-300'}`} />
            </div>
          </label>
        </div>
      </div>

      {/* Combined Preview */}
      <div className="bg-gray-50 rounded-xl p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-3 text-center">Banner Preview</h4>
        <div className="relative bg-white rounded-lg p-4 border">
          {/* Mock banner */}
          <div className="w-full h-16 bg-gradient-to-r from-blue-200 to-purple-200 rounded flex items-center justify-center">
            <span className="text-sm text-gray-600">Banner Content</span>
          </div>
          
          {/* Navigation Arrows */}
          {showArrows && (
            <>
              <button className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 shadow">
                <HiChevronLeft className="w-4 h-4 text-gray-700" />
              </button>
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 rounded-full p-1 shadow">
                <HiChevronRight className="w-4 h-4 text-gray-700" />
              </button>
            </>
          )}
          
          {/* Navigation Dots */}
          {showDots && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full"></div>
              <div className="w-2 h-2 bg-white bg-opacity-60 rounded-full"></div>
            </div>
          )}
        </div>
        
        <div className="text-xs text-gray-600 text-center mt-2">
          {showDots && showArrows && "Both dots and arrows enabled"}
          {showDots && !showArrows && "Only dots navigation"}
          {!showDots && showArrows && "Only arrow navigation"}
          {!showDots && !showArrows && "No navigation controls"}
        </div>
      </div>
    </div>
  );
};

export default HorizontalBannerNavigation;
