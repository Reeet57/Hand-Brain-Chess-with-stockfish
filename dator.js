"use strict";

let stockfish = new Worker("stockfish.js");

function getBestMove(fenPosition, limitedMoves, onBestMove) {
  stockfish.onmessage = function (event) {
    console.log(event.data);
    if (event.data.startsWith("bestmove ")) {
      // stockfish ger bästa draget med deta format:
      // bestmove f2g1q ponder f3g1
      // bestmove g8f6 ponder b3c5
      // vi vill plocka ut rutorna från och till, samt eventuellt vilken pjäs som ska promoveras till
      let from = event.data[9] + event.data[10];
      let to = event.data[11] + event.data[12];
      let promoPiece = event.data[13];

      if (promoPiece === " ") {
        onBestMove({ from, to });
      } else {
        onBestMove({ from, to, promotion: promoPiece });
      }
    }
  };

  stockfish.postMessage("position fen " + fenPosition);

  if (limitedMoves && limitedMoves.length > 0) {
    // Om vi ska begränsa oss till vissa drag, skicka dem till Stockfish för att begränsa sökningen
    stockfish.postMessage("go depth 10 searchmoves " + limitedMoves.join(" "));
  } else {
    stockfish.postMessage("go depth 10");
  }
}
