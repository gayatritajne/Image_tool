// src/components/ToolButton.jsx
import React from 'react';

const ToolButton = ({ icon: Icon, label, onClick,draggable = false, onDragStart }) => {
  return (
    <button
      title={label}
      className="tool-button"
      onClick={onClick}
      draggable={draggable}
      onDragStart={onDragStart}
    >
      {/* Icon component from react-icons */}
      {Icon && <Icon size={20} />}
      {/* Fallback for placeholder */}
      {!Icon && <span>{label.substring(0, 2)}</span>}
    </button>
  );
};

export default ToolButton;