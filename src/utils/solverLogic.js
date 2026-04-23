export function* solveSudoku(board) {
  const emptyCell = findEmpty(board);
  if (!emptyCell) {
    yield { type: 'complete', message: `Solved Successfully! The Backtracking algorithm has successfully satisfied all constraints by exhaustively exploring and pruning the decision tree.`, activeLine: 3, r: null, c: null };
    return true;
  }

  const [r, c] = emptyCell;
  yield { type: 'finding', r, c, message: `Finding next empty cell`, activeLine: 2 };

  for (let num = 1; num <= 9; num++) {
    yield { type: 'checking', r, c, num, message: `Checking Sudoku constraints`, activeLine: 5 };
    
    if (isValid(board, r, c, num)) {
      board[r][c] = num;
      yield { type: 'valid', r, c, num, message: `Placing valid number`, activeLine: 6 };
      
      yield { type: 'recursive_call', r, c, num, message: `Recursively solving remaining grid`, activeLine: 7 };
      if (yield* solveSudoku(board)) {
        return true;
      }
      
      board[r][c] = 0;
      yield { type: 'backtrack', r, c, num, message: `Backtracking: undoing previous step`, activeLine: 8 };
    } else {
       yield { type: 'invalid', r, c, num, message: `Conflict: skipping invalid number`, activeLine: 5 };
    }
  }
  
  yield { type: 'backtrack', r, c, message: `Backtracking: no valid number found, trying previous choice`, activeLine: 9 };
  return false;
}

function findEmpty(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) return [r, c];
    }
  }
  return null;
}

function isValid(board, r, c, num) {
  for (let i = 0; i < 9; i++) {
    if (board[r][i] === num) return false;
    if (board[i][c] === num) return false;
  }
  
  const boxR = Math.floor(r / 3) * 3;
  const boxC = Math.floor(c / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[boxR + i][boxC + j] === num) return false;
    }
  }
  return true;
}

// Function to get a sample board
export const getSampleBoard = () => [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

export const getEmptyBoard = () => Array(9).fill().map(() => Array(9).fill(0));
