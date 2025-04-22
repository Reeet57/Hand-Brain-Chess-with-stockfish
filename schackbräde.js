"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *27/2-2025 version 0.2
 *gjort av Walter Wingh
 **********************************************************************/

import { Chess } from "https://unpkg.com/chess.js@1.1.0/dist/esm/chess.js";
const promoDiv = document.getElementById("promo");
const promoQueenDiv = document.getElementById("promo-queen");
const promoRookDiv = document.getElementById("promo-rook");
const promoBishopDiv = document.getElementById("promo-bishop");
const promoKnightDiv = document.getElementById("promo-knight");
const promoCancelDiv = document.getElementById("promo-cancel");
let chess = new Chess();

let rankToRowNumber = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 };
function squareToRowNumber(square) {
  let rank = square[0];
  return rankToRowNumber[rank];
}
// tar in rutan exempelvis e8 och returnerar vilken rad e är vilket är 5.
function squareToColNumber(square) {
  let file = square[1];
  return parseInt(file, 10);
}
// tar rutan exempelvis e8 och returnerar raden som är 8.
let config = {
  //configurerar kod från chessbord.js
  position: "start",
  draggable: true,
  //gör så att man kan dra pjäser
  onDrop: function (source, target, piece, newPosition, oldPosition) {
    console.log(
      { oldPosition, newPosition, source, target, piece },
      chess.turn()
    );

    let validMoves = chess
      .moves({ square: source, verbose: true })
      .filter((move) => move.to === target);
    if (validMoves.length === 0) {
      return "snapback";
    }
    // bytte till denna funktion istället för en cath err funkton då detta är enklare och gör samma sak.
    if (validMoves[0].isPromotion()) {
      showPromoAtSquare(
        squareToRowNumber(target),
        squareToColNumber(target),
        function (choice) {
          console.log("promo Complete", choice);
          if (choice) {
            chess.move({ from: source, to: target, promotion: choice });
          }
          updateBoardPosition();
        }
      );
      return;
    }
    //löser logiken för promovering
    chess.move({ from: source, to: target });
    updateBoardPosition();
  },
};
// configurerar allt som finns i javascriptslänkarna

let board = Chessboard("board", config);

function updateBoardPosition() {
  board.position(chess.fen(), false);
  console.log("Det är nu " + chess.turn());

  if (chess.turn() === "w") {
    document.getElementById("turn").innerText = "vit";
  } else {
    document.getElementById("turn").innerText = "svart";
    getBestMove(chess.fen(), function (bestMove) {
      chess.move(bestMove);
      updateBoardPosition();
    }); //gör det stockfish tycker är bästa draget för svart
  }
  //skriver vems tur det är på skärmen
}

function getBoardSize() {
  return Math.min(window.innerHeight, window.innerWidth) * 0.8;
}

function showPromoAtSquare(row, column, onComplete) {
  let left = ((column - 1) / 8) * getBoardSize();
  let top = ((8 - row) / 8) * getBoardSize();
  //rader börjar nerifrån, så behöver flippa för att räkna från toppen

  promoDiv.style.left = left + "px";
  promoDiv.style.top = top + "px";
  promoDiv.style.display = "block";

  function onQueenClick() {
    completePromo("q");
  }
  function onRookClick() {
    completePromo("r");
  }
  function onBishopClick() {
    completePromo("b");
  }
  function onKnightClick() {
    completePromo("n");
  }
  function onCancelClick() {
    completePromo(undefined);
  }

  function completePromo(choice) {
    promoDiv.style.display = "none";
    promoQueenDiv.removeEventListener("click", onQueenClick);
    promoRookDiv.removeEventListener("click", onRookClick);
    promoBishopDiv.removeEventListener("click", onBishopClick);
    promoKnightDiv.removeEventListener("click", onKnightClick);
    promoCancelDiv.removeEventListener("click", onCancelClick);
    onComplete(choice);
  }
  // när man trycker på en knapp vid promovering så byts pjäsen ut, inget händer när man trycker på X
  promoQueenDiv.addEventListener("click", onQueenClick);
  promoRookDiv.addEventListener("click", onRookClick);
  promoBishopDiv.addEventListener("click", onBishopClick);
  promoKnightDiv.addEventListener("click", onKnightClick);
  promoCancelDiv.addEventListener("click", onCancelClick);
}

function resizeBoard() {
  const boarddiv = document.getElementById("container");
  const boardSize = getBoardSize();
  boarddiv.style.width = boardSize + "px";
  boarddiv.style.marginLeft = (window.innerWidth - boardSize) / 2 + "px";
  boarddiv.style.marginTop = (window.innerHeight - boardSize) / 2 + "px";
  board.resize();
  let squareSize = boardSize / 8;
  promoDiv.style.width = squareSize + "px";
}
window.addEventListener("resize", resizeBoard);
resizeBoard();
// ger schackbrädets storlek. marginalen fick jag genom att ta (totala bredden minus brädets storlek) delat med två

function playGame() {
  chess = new Chess(); //"rnbqkb1r/pppp2Pp/2n5/8/8/8/PPP1PPPP/RNBQKBNR w KQkq - 1 5")
  board.start(true);
  board.position(chess.fen());
}
document.getElementById("start").addEventListener("click", playGame);
playGame();
// knapp för at starta om brädet

console.log(getBestMove);
