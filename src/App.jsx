import React, { useState, useEffect, useRef } from 'react';
import SudokuGrid from './components/SudokuGrid';
import Controls from './components/Controls';
import ExplanationPanel from './components/ExplanationPanel';
import PseudoCode from './components/PseudoCode';
import Metrics from './components/Metrics';
import { solveSudoku, getSampleBoard } from './utils/solverLogic';
import './index.css'; // Make sure the styles are applied

export default function App() {
  const [board, setBoard] = useState(getSampleBoard());
  const [cellStates, setCellStates] = useState({});
  const [currentExplanation, setCurrentExplanation] = useState(null);
  const [activeCodeLine, setActiveCodeLine] = useState(1);
  
  const [isSolving, setIsSolving] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(300);
  
  const [metrics, setMetrics] = useState({ steps: 0, backtracks: 0, timeMs: 0 });

  const generatorRef = useRef(null);
  const animationRef = useRef(null);
  
  const speedRef = useRef(speed);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const handleStart = () => {
    const boardCopy = board.map(row => [...row]);
    generatorRef.current = solveSudoku(boardCopy);
    setIsSolving(true);
    setIsPaused(false);
    setCurrentExplanation(null);
    setCellStates({});
    setMetrics({ steps: 0, backtracks: 0, timeMs: 0 });
    
    runStep();
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
    runStep();
  };

  const handleReset = () => {
    setIsSolving(false);
    setIsPaused(false);
    clearTimeout(animationRef.current);
    generatorRef.current = null;
    setBoard(getSampleBoard());
    setCellStates({});
    setCurrentExplanation(null);
    setMetrics({ steps: 0, backtracks: 0, timeMs: 0 });
    setActiveCodeLine(1);
  };

  const runStep = () => {
    if (isPausedRef.current) return;
    if (!generatorRef.current) return;

    const { value, done } = generatorRef.current.next();

    if (done) {
      setIsSolving(false);
      return;
    }

    const { type, r, c, num, message, activeLine } = value;
    
    setCellStates(prev => {
      const newStates = { ...prev };
      
      // Clear previous transient states (like checking)
      Object.keys(newStates).forEach(key => {
        if (newStates[key] === 'checking') {
          delete newStates[key];
        }
      });

      if (r !== null && c !== null) {
        newStates[`${r}-${c}`] = type;
        
        if (type === 'valid') {
           setBoard(b => {
             const nb = b.map(row => [...row]);
             nb[r][c] = num;
             return nb;
           });
        } else if (type === 'backtrack') {
           setBoard(b => {
             const nb = b.map(row => [...row]);
             nb[r][c] = 0;
             return nb;
           });
        }
      }
      return newStates;
    });

    setCurrentExplanation({ type, message });
    setActiveCodeLine(activeLine);

    setMetrics(prev => ({
      ...prev,
      steps: prev.steps + 1,
      backtracks: type === 'backtrack' ? prev.backtracks + 1 : prev.backtracks,
      timeMs: prev.timeMs + speedRef.current
    }));

    animationRef.current = setTimeout(runStep, speedRef.current);
  };

  return (
    <div className="app-container">
      {/* Left Sidebar */}
      <div className="sidebar">
        <h1 className="app-title">Sudoku Visualizer</h1>
        <p className="app-subtitle" style={{ marginBottom: '2rem' }}>
          Real-time DAA Backtracking Demonstration
        </p>
        
        <Controls 
          isSolving={isSolving}
          isPaused={isPaused}
          onStart={handleStart}
          onPause={handlePause}
          onResume={handleResume}
          onReset={handleReset}
          speed={speed}
          onSpeedChange={setSpeed}
        />
        
        <Metrics 
          steps={metrics.steps}
          backtracks={metrics.backtracks}
          timeMs={metrics.timeMs}
        />
        
        <PseudoCode activeLine={activeCodeLine} />
      </div>

      {/* Main Grid Area */}
      <div className="main-area">
        <SudokuGrid board={board} cellStates={cellStates} />
      </div>

      {/* Right Sidebar */}
      <div className="sidebar-right">
        <ExplanationPanel explanation={currentExplanation} />
      </div>
    </div>
  );
}
