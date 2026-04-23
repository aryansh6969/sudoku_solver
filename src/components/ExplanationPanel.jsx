import React from 'react';

export default function ExplanationPanel({ explanation }) {
  return (
    <div className="glass-panel" style={{ minHeight: '150px' }}>
      <div className="panel-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
        What is happening now?
      </div>
      <div className="panel-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {explanation ? (
          <div className={`explanation-item type-${explanation.type}`} style={{ fontSize: '1.25rem', fontWeight: '500', textAlign: 'center', width: '100%', padding: '1.5rem', borderLeft: 'none' }}>
            {explanation.message}
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)' }}>
            Press Start to begin execution trace...
          </div>
        )}
      </div>
    </div>
  );
}
