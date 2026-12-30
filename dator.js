"use strict";

let stockfish = new Worker("stockfish.js");
let stockfishSearchDepth = 15;

const strengthSlider = document.getElementById("strength-slider");
const strengthValue = document.getElementById("strength-value");

strengthSlider.addEventListener("input", function () {
  stockfishSearchDepth = Number(strengthSlider.value);
  strengthValue.textContent =
    stockfishSearchDepth === 0 || stockfishSearchDepth === 20
      ? stockfishSearchDepth === 0
        ? "OFF"
        : "MAX"
      : String(stockfishSearchDepth);
});

function getBestMove(fenPosition, limitedMoves, onBestMove) {
  stockfish.onmessage = function (event) {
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
    stockfish.postMessage(
      "go depth " + Math.max(1, stockfishSearchDepth) + " searchmoves " + limitedMoves.join(" ")
    );
  } else {
    stockfish.postMessage("go depth " + Math.max(1, stockfishSearchDepth));
  }
}
