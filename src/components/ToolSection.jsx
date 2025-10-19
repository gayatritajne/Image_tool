// src/components/ToolSection.jsx
import React from 'react';

const ToolSection = ({ title, children, className = '',onDrop,
onDragOver }) => {
  
   const handleDragOver = (e) => {
    e.preventDefault(); // this is required for drop to work
  };

  return (
    <div className={`tool-section ${className}`}
    onDrop={onDrop}
    onDragOver={handleDragOver}
    style={{ minHeight: "150px" }}>
      
        {/* The title */}
      {title && <span className="tool-section-title">{title}</span>}
      <div className="tool-section-buttons">
        {children}
      </div>
     
    </div>
  );
};

export default ToolSection;