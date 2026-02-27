import React from 'react';
import Board from './Board';

function Game() {
  return (
    <div>
      <h1>Tic-Tac-Toe: X vs O</h1>  
      <Board />
    </div>
  );
}

{winner && (
  <div className="win-message">
    Ai câștigat!
  </div>
)}

export default Game;
