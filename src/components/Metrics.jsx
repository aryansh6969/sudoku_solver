import React from 'react';

export default function Metrics({ steps, backtracks, timeMs }) {
  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <div className="panel-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
        Performance Metrics
      </div>
      <div className="panel-content metrics-grid">
        <div className="metric-card">
          <div className="metric-value">{steps}</div>
          <div className="metric-label">Total Steps</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">{backtracks}</div>
          <div className="metric-label">Backtracks</div>
        </div>
        <div className="metric-card" style={{ gridColumn: 'span 2' }}>
          <div className="metric-value">{(timeMs / 1000).toFixed(2)}s</div>
          <div className="metric-label">Time Elapsed</div>
        </div>
      </div>
    </div>
  );
}
