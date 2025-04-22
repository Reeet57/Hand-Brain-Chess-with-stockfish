"use strict";

let stockfish = new Worker("stockfish.js");

function getBestMove(fenPosition, onBestMove) {
  stockfish.onmessage = function (event) {
    console.log(event.data);
    if (event.data.startsWith("bestmove ")) {
      let from = event.data.substr("bestmove ".length, 2);
      let to = event.data.substr("bestmove xx".length, 2);
      onBestMove({ from, to });
    } // stockfish ger bestMove i consolen som "bestmove g8f6" vilket betyder från g8 till f6
  };

  stockfish.postMessage("position fen " + fenPosition);
  stockfish.postMessage("go depth 15");
}
