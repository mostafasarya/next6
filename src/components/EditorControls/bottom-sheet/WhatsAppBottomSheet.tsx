'use client';

import React, { useState, useEffect } from 'react';
import { HiX, HiChevronUp, HiChevronDown } from 'react-icons/hi';

export interface WhatsAppTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  content: React.ReactNode;
}

interface WhatsAppBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  tabs?: WhatsAppTab[];
  children?: React.ReactNode;
  height?: string | number;
  maxHeight?: string | number;
  className?: string;
}

const WhatsAppBottomSheet: React.FC<WhatsAppBottomSheetProps> = ({
  isOpen,
  onClose,
  title = 'Settings',
  tabs = [],
  children,
  height = '60vh',
  maxHeight = '80vh',
  className = ''
}) => {
  const [activeTab, setActiveTab] = useState(tabs.length > 0 ? tabs[0].id : '');
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    if (tabs.length > 0 && !activeTab) {
      setActiveTab(tabs[0].id);
    }
  }, [tabs, activeTab]);

  if (!isOpen) return null;

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;

  return (
    <>
      {/* No backdrop - keep background fully visible and interactive */}
      
      {/* Clickable area to close - only covers the visible area above the sheet */}
      <div 
        className="fixed inset-0 z-40 pointer-events-none"
        style={{ bottom: isMinimized ? '80px' : height }}
      >
        <div 
          className="absolute inset-0 pointer-events-auto"
          onClick={onClose}
        />
      </div>
      
      {/* Bottom Sheet */}
      <div 
        className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-50 transform transition-all duration-300 ease-out ${
          isMinimized ? 'translate-y-[calc(100%-80px)]' : 'translate-y-0'
        } ${className}`}
        style={{
          height: isMinimized ? '80px' : height,
          maxHeight: isMinimized ? '80px' : maxHeight,
          boxShadow: '0 -10px 25px rgba(0, 0, 0, 0.15), 0 -4px 10px rgba(0, 0, 0, 0.08)',
          border: '1px solid rgba(0, 0, 0, 0.1)',
          borderBottom: 'none'
        }}
      >
        {/* Header with drag indicator */}
        <div className="flex flex-col items-center pt-1 pb-1">
          {/* Drag indicator */}
          <div className="w-10 h-1 bg-gray-300 rounded-full mb-1"></div>
          
          {/* Header content */}
          <div className="flex items-center justify-between w-full px-6 pb-1">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                {isMinimized ? (
                  <HiChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <HiChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="tooltip-container">
                <span className="text-xs text-gray-400">💡</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <HiX className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* WhatsApp-style Tab Bar */}
            {tabs.length > 0 && (
              <div className="flex justify-center bg-gray-50 border-t border-gray-200">
                <div className="flex bg-white rounded-full p-1 m-3 shadow-sm border border-gray-200">
                  {tabs.map((tab, index) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full ${
                        activeTab === tab.id
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {tab.icon && (
                        <span className={`${activeTab === tab.id ? 'text-white' : 'text-gray-500'}`}>
                          {tab.icon}
                        </span>
                      )}
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6" style={{ maxHeight: 'calc(100% - 140px)' }}>
              {tabs.length > 0 ? activeTabContent : children}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default WhatsAppBottomSheet;
