// src/components/common/StatsCard/StatsCard.jsx
import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, change, icon, color }) => {
  return (
    <div className="stats-card">
      <div className="stats-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stats-content">
        <h3 className="stats-title">{title}</h3>
        <div className="stats-value">{value}</div>
        <div className="stats-change">{change}</div>
      </div>
    </div>
  );
};

export default StatsCard;
