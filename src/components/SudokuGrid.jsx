import React from 'react';

export default function SudokuGrid({ board, cellStates }) {
  // board is a 9x9 array
  // cellStates is an object tracking the status of each cell: {'r-c': 'checking' | 'valid' | 'invalid' | 'backtrack'}
  
  return (
    <div className="sudoku-container">
      <div className="sudoku-grid">
        {board.map((row, r) => 
          row.map((cellValue, c) => {
            const cellKey = `${r}-${c}`;
            const state = cellStates[cellKey] || '';
            const isInitial = cellValue !== 0 && state === '';
            
            return (
              <div 
                key={cellKey} 
                className={`cell ${isInitial ? 'initial' : ''} ${state}`}
              >
                {cellValue !== 0 ? cellValue : ''}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
