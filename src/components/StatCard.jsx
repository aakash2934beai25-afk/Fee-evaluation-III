import { memo } from 'react';

export const StatCard = memo(({ label, value, subtext }) => (
  <div className="metric-card">
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    {subtext && <div className="metric-subtext">{subtext}</div>}
  </div>
));