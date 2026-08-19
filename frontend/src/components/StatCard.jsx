import React from "react";

export default function StatCard({ title, value, icon: IconComponent, colorClass, description }) {
  return (
    <div className="glass-card stat-card">
      <div className={`stat-icon ${colorClass}`}>
        <IconComponent size={24} />
      </div>
      <div className="stat-info">
        <span className="stat-label">{title}</span>
        <span className="stat-value">{value}</span>
        {description && <span className="stat-desc">{description}</span>}
      </div>
    </div>
  );
}
