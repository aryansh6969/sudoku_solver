import React from 'react';

export default function Controls({
  isSolving,
  isPaused,
  onStart,
  onPause,
  onResume,
  onReset,
  speed,
  onSpeedChange
}) {
  return (
    <div className="glass-panel">
      <div className="panel-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
        Controls
      </div>
      <div className="panel-content controls-panel">
        {!isSolving ? (
          <button className="btn primary" onClick={onStart}>Start Solving</button>
        ) : isPaused ? (
          <button className="btn primary" onClick={onResume}>Resume</button>
        ) : (
          <button className="btn" onClick={onPause}>Pause</button>
        )}
        
        <button className="btn danger" onClick={onReset}>Reset Board</button>
        
        <div className="slider-container" style={{ marginTop: '1rem' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Animation Speed: {speed}ms
          </label>
          <input 
            type="range" 
            min="10" 
            max="1000" 
            step="10" 
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="slider"
          />
        </div>
      </div>
    </div>
  );
}
