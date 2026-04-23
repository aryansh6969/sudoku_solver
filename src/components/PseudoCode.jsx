import React from 'react';

const codeLines = [
  { num: 1, text: "function solve(board) {" },
  { num: 2, text: "  const [r, c] = findEmpty(board);" },
  { num: 3, text: "  if (!empty) return true; // Solved!" },
  { num: 4, text: "  for (let num = 1; num <= 9; num++) {" },
  { num: 5, text: "    if (isValid(board, r, c, num)) {" },
  { num: 6, text: "      board[r][c] = num;" },
  { num: 7, text: "      if (solve(board)) return true;" },
  { num: 8, text: "      board[r][c] = 0; // Backtrack" },
  { num: null, text: "    }" },
  { num: null, text: "  }" },
  { num: 9, text: "  return false; // Exhausted choices" },
  { num: null, text: "}" }
];

export default function PseudoCode({ activeLine }) {
  return (
    <div className="glass-panel" style={{ marginTop: '2rem' }}>
      <div className="panel-header">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
        Algorithm Trace
      </div>
      <div className="panel-content code-panel">
        {codeLines.map((line, idx) => (
          <div 
            key={idx} 
            className={`code-line ${activeLine === line.num ? 'active' : ''}`}
          >
            <span style={{ display: 'inline-block', width: '24px', opacity: 0.5 }}>
              {line.num || ''}
            </span>
            <span>{line.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
