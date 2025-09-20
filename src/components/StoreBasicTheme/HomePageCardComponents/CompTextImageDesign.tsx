'use client';

import React, { useState, useRef } from 'react';
import { HiCamera, HiTrash, HiPencil, HiPhotograph, HiSelector, HiRefresh, HiLink } from 'react-icons/hi';
import StyleTextUser from '../../EditorControls/PropertiesManagement/StyleTextUser';
import CreateLink, { LinkData } from '../../EditorControls/PropertiesManagement/CreateLink';
import '../../EditorControls/PropertiesManagement/SystemControlIcons.css';
import '../../../app/system-control-assets/SystemControlAssets.css';
import './CompTextImageDesign.css';

interface TextImageRow {
  id: string;
  text: string;
  textStyles: {
    fontSize: number;
    fontFamily: string;
    color: string;
    fontWeight: string;
    bottomSpacing: number;
    textAlign: string;
  };
  image: string | null;
  layout: 'image-left' | 'image-right';
  linkData?: LinkData;
}

interface CompTextImageDesignProps {
  title?: string;
  backgroundColor?: string;
  borderRadius?: string;
}

const CompTextImageDesign: React.FC<CompTextImageDesignProps> = ({
  title = "Content Showcase",
  backgroundColor = "#ffffff",
  borderRadius = "16px"
}) => {
  const [titleText, setTitleText] = useState(title);
  const [titleStyles, setTitleStyles] = useState({
    fontSize: 32,
    fontFamily: 'Inter, system-ui, sans-serif',
    color: '#1f2937',
    fontWeight: '700',
    textAlign: 'left' as const
  });
  const [rows, setRows] = useState<TextImageRow[]>([
    {
      id: '1',
      text: 'Your main heading goes here',
      textStyles: {
        fontSize: 24,
        fontFamily: 'Inter, sans-serif',
        color: '#1f2937',
        fontWeight: '600',
        bottomSpacing: 16,
        textAlign: 'left'
      },
      image: null,
      layout: 'image-left'
    }
  ]);

  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});
  const [dragStates, setDragStates] = useState<{ [key: string]: boolean }>({});
  const [showCreateLink, setShowCreateLink] = useState(false);
  const [currentRowForLink, setCurrentRowForLink] = useState<string | null>(null);

  const addNewRow = () => {
    const newRow: TextImageRow = {
      id: Date.now().toString(),
      text: 'Add your content here',
      textStyles: {
        fontSize: 18,
        fontFamily: 'Inter, sans-serif',
        color: '#374151',
        fontWeight: '400',
        bottomSpacing: 16,
        textAlign: 'left'
      },
      image: null,
      layout: 'image-left'
    };
    
    setRows(prev => [...prev, newRow]);
  };

  const removeRow = (id: string) => {
    if (rows.length <= 1) return;
    setRows(prev => prev.filter(row => row.id !== id));
  };

  const updateRowText = (id: string, text: string) => {
    setRows(prev => prev.map(row => 
      row.id === id ? { ...row, text } : row
    ));
  };

  const updateRowTextStyles = (id: string, textStyles: any) => {
    setRows(prev => prev.map(row => 
      row.id === id ? { ...row, textStyles } : row
    ));
  };

  const toggleRowLayout = (id: string) => {
    setRows(prev => prev.map(row => 
      row.id === id 
        ? { ...row, layout: row.layout === 'image-left' ? 'image-right' : 'image-left' }
        : row
    ));
  };

  const handleImageUpload = (id: string, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setRows(prev => prev.map(row => 
        row.id === id ? { ...row, image: e.target?.result as string } : row
      ));
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(id, file);
    }
  };

  const handleDragOver = (id: string, e: React.DragEvent) => {
    e.preventDefault();
    setDragStates(prev => ({ ...prev, [id]: true }));
  };

  const handleDragLeave = (id: string, e: React.DragEvent) => {
    e.preventDefault();
    setDragStates(prev => ({ ...prev, [id]: false }));
  };

  const handleDrop = (id: string, e: React.DragEvent) => {
    e.preventDefault();
    setDragStates(prev => ({ ...prev, [id]: false }));
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageUpload(id, file);
    }
  };

  const removeImage = (id: string) => {
    setRows(prev => prev.map(row => 
      row.id === id ? { ...row, image: null } : row
    ));
    
    if (fileInputRefs.current[id]) {
      fileInputRefs.current[id]!.value = '';
    }
  };

  const handleCreateLink = (rowId: string) => {
    setCurrentRowForLink(rowId);
    setShowCreateLink(true);
  };

  const handleSaveLink = (linkData: LinkData) => {
    if (currentRowForLink) {
      setRows(prev => prev.map(row => 
        row.id === currentRowForLink ? { ...row, linkData } : row
      ));
    }
    setShowCreateLink(false);
    setCurrentRowForLink(null);
  };

  const handleRemoveLink = () => {
    if (currentRowForLink) {
      setRows(prev => prev.map(row => 
        row.id === currentRowForLink ? { ...row, linkData: undefined } : row
      ));
    }
    setShowCreateLink(false);
    setCurrentRowForLink(null);
  };

  return (
    <div 
      className="comp-textimage-design"
      style={{ 
        backgroundColor,
        borderRadius,
        border: '1px solid #e5e7eb',
        margin: '20px 0',
        overflow: 'hidden',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      }}
    >
      {/* Header Tooltip with Extended Background */}
      <div className="component-header-tooltip" style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        height: '50px',
        background: 'rgb(44, 62, 80)',
        borderRadius: '16px 16px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 20,
        boxShadow: '0 2px 8px rgba(30, 58, 138, 0.2)',
        transition: 'all 0.2s ease'
      }}>
        {/* Drag Handle - Left Side */}
        <button
          className="system-control-icon drag small"
          title="Drag to reorder"
          style={{ 
            cursor: 'grab',
            position: 'absolute',
            left: '15px',
            background: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#ef4444'
          }}
        >
          <HiSelector />
        </button>

        {/* Flip Icon - Center */}
        <button
          onClick={() => {
            // Toggle layout for all rows
            setRows(prev => prev.map(row => ({
              ...row,
              layout: row.layout === 'image-left' ? 'image-right' : 'image-left'
            })));
          }}
          className="flip-header-btn"
          title="Flip all layouts"
          style={{
            background: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            color: '#ef4444',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            transition: 'all 0.2s ease',
            fontSize: '16px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f8f9fa';
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#ffffff';
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <HiRefresh />
        </button>
      </div>

      {/* Title Text Field - With top padding for header */}
      <div style={{ padding: '70px 20px 0 20px' }}>
        <StyleTextUser
          value={titleText}
          onChange={setTitleText}
          styles={titleStyles}
          onStylesChange={setTitleStyles}
        />
      </div>


      {/* Add Row Button */}
      <div className="textimage-controls" style={{ padding: '10px 20px' }}>
          <button
            onClick={addNewRow}
            className="add-row-btn"
            title="Add new row"
          >
            + Add Row
          </button>
          <span className="row-count">
            {rows.length} row{rows.length !== 1 ? 's' : ''}
          </span>
        </div>

      {/* Content Rows */}
      <div className="textimage-content">
        {rows.map((row, index) => (
          <div key={row.id} className={`textimage-row ${row.layout}`}>

            {/* Image Section */}
            <div className="image-section">
              <div 
                className={`image-upload-area ${dragStates[row.id] ? 'dragging' : ''} ${row.image ? 'has-image' : ''}`}
                onDragOver={(e) => handleDragOver(row.id, e)}
                onDragLeave={(e) => handleDragLeave(row.id, e)}
                onDrop={(e) => handleDrop(row.id, e)}
                onClick={() => !row.image && fileInputRefs.current[row.id]?.click()}
              >
                {row.image ? (
                  <div className="uploaded-image-container">
                    <img 
                      src={row.image} 
                      alt={`Row ${index + 1} content`} 
                      className="uploaded-image"
                    />
                    <div className="image-tooltip">
                      <button
                        className="system-control-icon camera small"
                        onClick={(e) => {
                          e.stopPropagation();
                          fileInputRefs.current[row.id]?.click();
                        }}
                        title="Change image"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <HiCamera />
                      </button>
                      <button
                        className="system-control-icon link small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCreateLink(row.id);
                        }}
                        title="Create link"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <HiLink />
                      </button>
                      <button
                        className="system-control-icon delete small"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(row.id);
                        }}
                        title="Remove image"
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'white',
                          cursor: 'pointer',
                          padding: '4px',
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <HiTrash />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="upload-placeholder">
                    <div className="upload-icon">
                      <HiPhotograph />
                    </div>
                    <div className="upload-text">
                      <strong>Click to upload</strong> or drag and drop
                    </div>
                    <div className="upload-subtext">
                      PNG, JPG, GIF up to 10MB
                    </div>
                  </div>
                )}
              </div>
              
              <input
                ref={(el) => fileInputRefs.current[row.id] = el}
                type="file"
                accept="image/*"
                onChange={(e) => handleFileSelect(row.id, e)}
                className="file-input"
                style={{ display: 'none' }}
              />
            </div>

            {/* Text Section */}
            <div className="text-section">
              {/* Text Controls Tooltip - Only Delete Button */}
              {rows.length > 1 && (
                <div className="text-controls-tooltip">
                  <button
                    onClick={() => removeRow(row.id)}
                    className="system-control-icon delete small"
                    title="Remove row"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      cursor: 'pointer',
                      padding: '4px',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <HiTrash />
                  </button>
                </div>
              )}
              
              <StyleTextUser
                value={row.text}
                onChange={(text) => updateRowText(row.id, text)}
                styles={row.textStyles}
                onStylesChange={(styles) => updateRowTextStyles(row.id, styles)}
                placeholder="Click to add your text..."
                className="textimage-style-text"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Add Row Footer */}
      <div className="textimage-footer">
        <button
          onClick={addNewRow}
          className="add-row-footer-btn"
          title="Add another row"
        >
          <span className="plus-icon">+</span>
          Add Another Row
        </button>
      </div>

      {/* Create Link Drawer */}
      <CreateLink
        isOpen={showCreateLink}
        onClose={() => {
          setShowCreateLink(false);
          setCurrentRowForLink(null);
        }}
        title="Create Image Link"
        initialLinkData={currentRowForLink ? rows.find(r => r.id === currentRowForLink)?.linkData : undefined}
        onSave={handleSaveLink}
        onRemove={handleRemoveLink}
        width={350}
        position="right"
        pushContent={true}
      />
    </div>
  );
};

export default CompTextImageDesign;