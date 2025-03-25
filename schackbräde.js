"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *27/2-2025 version 0.2
 *gjort av Walter Wingh
 **********************************************************************/

function isWhite(piece) {
  return piece[0] === "w";
}
//bestämer om en pjäs är svart eller vit

const gameState = {
  whiteTurn: true,
};
//vems drag det är

var config = {
  position: "start",
  draggable: true,
  onDrop: (source, target, piece, newPosition, oldPosition) => {
    console.log(
      Object.keys(oldPosition).length,
      Object.keys(newPosition).length
    );
    if (Object.keys(oldPosition).length !== Object.keys(newPosition).length) {
      return "snapback";
      // den gamla positionen och den nya positionen är objekt, om dessa inte har lika antal element så  är enn pjäs
      //utanför spelplanen, då ska turen inte bytas
    }
    if (isWhite(piece) !== gameState.whiteTurn) {
      return "snapback";
    }
    if (newPosition === oldPosition) {
      return "snapback";
    }
    // om den nya rutan är samma som den gamla rutan så ska inget drag göras
    gameState.whiteTurn = !gameState.whiteTurn;
  },
};
// configurerar allt som finns i javascriptslänkarna

var board = Chessboard("board", config);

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
  board.start(true);
  gameState.whiteTurn = true;
}
document.getElementById("start").addEventListener("click", playGame);
playGame();
// knapp för at starta om brädet
