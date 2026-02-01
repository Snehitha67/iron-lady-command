import React from 'react';

const statusStyles = {
  "In Progress": { bg: "#fff3cd", color: "#856404", dot: "#e8a838" },
  "Upcoming":    { bg: "#cce5ff", color: "#004085", dot: "#3a7ca5" },
  "Completed":   { bg: "#d4edda", color: "#155724", dot: "#28a745" },
};

const StatusBadge = ({ status }) => {
  const s = statusStyles[status] || { bg: "#eee", color: "#333", dot: "#999" };

  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      background: s.bg,
      color: s.color,
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 600,
    }}>
      <span style={{
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: s.dot,
        display: "inline-block",
      }} />
      {status}
    </span>
  );
};

export default StatusBadge;
