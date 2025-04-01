"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *27/2-2025 version 0.2
 *gjort av Walter Wingh
 **********************************************************************/

import { Chess } from "https://unpkg.com/chess.js@1.1.0/dist/esm/chess.js";
let chess = new Chess();
//importerar chess.js kod

let config = {
  //configurerar kod från chessbord.js
  position: "start",
  draggable: true,
  onDrop: (source, target, piece, newPosition, oldPosition) => {
    //funktion med alla argument för ett drag som gjorts
    console.log(
      { oldPosition, newPosition, source, target, piece },
      chess.turn()
    );
    try {
      chess.move({ from: source, to: target });
    } catch (err) {
      return "snapback";
    }

    board.position(chess.fen(), false);
    if (chess.turn() === "w") {
      document.getElementById("turn").innerText = "vit";
    } else {
      document.getElementById("turn").innerText = "svart";
    }
    //skriver vems tur det är på skärmen
  },
};
// configurerar allt som finns i javascriptslänkarna

let board = Chessboard("board", config);

function resizeBoard() {
  const boarddiv = document.getElementById("container");
  const size = Math.min(window.innerHeight, window.innerWidth) * 0.8;
  boarddiv.style.width = size + "px";
  boarddiv.style.marginLeft = (window.innerWidth - size) / 2 + "px";
  boarddiv.style.marginTop = (window.innerHeight - size) / 2 + "px";
  board.resize();
}
window.addEventListener("resize", resizeBoard);
resizeBoard();
// ger schackbrädets storlek. marginalen fick jag genom att ta (totala bredden minus brädets storlek) delat med två

function playGame() {
  chess = new Chess();
  board.start(true);
  board.position(chess.fen());
}
document.getElementById("start").addEventListener("click", playGame);
playGame();
// knapp för at starta om brädet
