import React from 'react';

function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button
      className={`square ${isWinningSquare ? "winning-square" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default Square;


SudokuBoard.js
// TASK 1
import React from "react";
import Cell from "./Cell";

function SudokuBoard({ board, onCellChange, conflicts }) {
  return (
    <div className="board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="row">
          {row.map((value, colIndex) => {
            const isConflict = conflicts.some(
              ([conflictRow, conflictCol]) => conflictRow === rowIndex && conflictCol === colIndex
            );
            return (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                row={rowIndex}
                col={colIndex}
                value={value}
                onChange={onCellChange}
                isConflict={isConflict}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default SudokuBoard;

App.js
// TASK 2
import React, { useState } from "react";
import SudokuBoard from "./SudokuBoard";
import "./App.css";

const initialBoard = [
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

function App() {
  const [board, setBoard] = useState(initialBoard);
  const [conflicts, setConflicts] = useState([]);

  // TASK 6
  const findConflicts = (board) => {
    let conflictPositions = [];

    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        const value = board[row][col];
        if (value === 0) continue;

        // Verificare rând
        for (let c = 0; c < 9; c++) {
          if (c !== col && board[row][c] === value) {
            conflictPositions.push([row, col]);
          }
        }
        // Verificare coloană
        for (let r = 0; r < 9; r++) {
          if (r !== row && board[r][col] === value) {
            conflictPositions.push([row, col]);
          }
        }
        // Verificare subgrid
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let r = startRow; r < startRow + 3; r++) {
          for (let c = startCol; c < startCol + 3; c++) {
            if ((r !== row || c !== col) && board[r][c] === value) {
              conflictPositions.push([row, col]);
            }
          }
        }
      }
    }
    return conflictPositions;
  };

  // TASK 4 + 5
  const handleCellChange = (row, col, value) => {
    const newBoard = board.map((r) => [...r]);

    if (value === "" || (Number(value) >= 1 && Number(value) <= 9)) {
      newBoard[row][col] = value === "" ? 0 : Number(value);
      setBoard(newBoard);

      const conflictsFound = findConflicts(newBoard);
      setConflicts(conflictsFound);
    }
  };

  // TASK 7
  const checkWin = () => {
    const hasEmpty = board.some((row) => row.includes(0));
    const conflictsFound = findConflicts(board);

    if (!hasEmpty && conflictsFound.length === 0) {
      alert("🎉 Felicitări, Sudoku complet!");
    } else {
      alert("⚠️ Tabla nu este completă sau are erori!");
    }
  };

  // TASK 8
  const resetBoard = () => {
    setBoard(initialBoard);
    setConflicts([]);
  };

  return (
    <div className="App">
      <h1>Sudoku Game</h1>
      <SudokuBoard board={board} onCellChange={handleCellChange} conflicts={conflicts} />
      <div className="buttons">
        <button onClick={checkWin}>Check</button>
        <button onClick={resetBoard}>Reset</button>
      </div>
    </div>
  );
}

export default App;

Cell.js 
// TASK 3
import React from "react";

function Cell({ row, col, value, onChange, isConflict }) {
  const handleChange = (e) => {
    onChange(row, col, e.target.value);
  };

  return (
    <input
      className={`cell ${isConflict ? "conflict" : ""}`}
      type="text"
      value={value === 0 ? "" : value}
      onChange={handleChange}
      maxLength={1}
    />
  );
}

export default Cell;

App.css
.App {
  text-align: center;
  padding: 20px;
}

.board {
  display: grid;
  grid-template-rows: repeat(9, 1fr);
  width: 360px;
  margin: 20px auto;
}

.row {
  display: grid;
  grid-template-columns: repeat(9, 1fr);
}

.cell {
  width: 40px;
  height: 40px;
  text-align: center;
  border: 1px solid #aaa;
  font-size: 20px;
}

.cell:nth-child(3n) {
  border-right: 2px solid black;
}
.row:nth-child(3n) .cell {
  border-bottom: 2px solid black;
}

.conflict {
  background-color: #ffcccc;
}

.buttons {
  margin-top: 20px;
}

button {
  margin: 0 10px;
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}

index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; 
import './App.css';     

const root = ReactDOM.createRoot(document.getElementById('root'));
 root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
  
);











 
