import React from 'react';

const ProgressBar = ({ value, color = "#e8a838", height = 6 }) => {
  return (
    <div style={{
      background: "#f0f0f0",
      borderRadius: height,
      height: height,
      width: "100%",
      overflow: "hidden",
    }}>
      <div style={{
        width: `${Math.min(value, 100)}%`,
        height: "100%",
        background: color,
        borderRadius: height,
        transition: "width 0.5s ease",
      }} />
    </div>
  );
};

export default ProgressBar;
