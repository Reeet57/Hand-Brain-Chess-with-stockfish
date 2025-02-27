"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *12/1-2025 version 0.1
 *gjort av Walter Wingh
 **********************************************************************/

const R = "WRook";
const N = "WKnight";
const Bi = "WBishop";
const Q = "WQueen";
const K = "WKing";
const P = "WPawn";
const r = "BRook";
const n = "BNight";
const bi = "BBishop";
const q = "BQueen";
const k = "BKing";
const p = "BPawn";
//små bokstäver är svarta pjäser, stora bokstäver är vita

function W(type) {
  return {
    type: type,
    color: "white",
  };
}
function B(type) {
  return {
    type: type,
    color: "black",
  };
}

let board = [
  [W(r), W(n), W(bi), W(q), W(k), W(bi), W(n), W(r)],
  [W(p), W(p), W(p), W(p), W(p), W(p), W(p), W(p)],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0],
  [B(P), B(P), B(P), B(P), B(P), B(P), B(P), B(P)],
  [B(R), B(N), B(Bi), B(Q), B(K), B(Bi), B(N), B(R)],
];

//schack brädet gjort i en array, varje array är en rad på brädet med
//en funktion för svarta pjäser och en funktion för vita pjäser.
//Alla päser är konstanter.

/*for (let x = 0; x < 8; x++) {
for (let y = 0; y < 8; y++) {
drawPiece(x, y);
}
}*/

/*function drawPiece(x, y) {
let piece = [x][y];
let xpos = x * width + 100;
}*/

document.addEventListener("DOMContentLoaded", function () {
  const chessboard = document.getElementById("chessboard");

  //
  chessboard.style.display = "grid";
  chessboard.style.gridTemplateColumns = "repeat(8, 50px)";
  chessboard.style.gridTemplateRows = "repeat(8, 50px)";
  chessboard.style.width = "400px";
  chessboard.style.height = "400px";
  chessboard.style.border = "2px solid black";
  // schackbrädets dimensioner

  const lightColor = "#F5F5DC"; // ljusa rutor (beige)
  const darkColor = "#b58863"; // mörka rutor (brown)

  // centrerar brädet
  chessboard.style.position = "absolute";
  chessboard.style.top = "50%";
  chessboard.style.left = "50%";
  chessboard.style.transform = "translate(-50%, -50%)";

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const square = document.createElement("div");
      square.style.width = "50px";
      square.style.height = "50px";

      // lägger till valbara färjer på rutorna
      square.style.backgroundColor =
        (row + col) % 2 === 0 ? lightColor : darkColor;

      chessboard.appendChild(square);
    }
  }
});

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.style = "border:1px solid #0F0000;";

canvas.width = 400;
canvas.height = 400;


var board1 = Chessboard('board1', 'start')

board1.move("e2-e4")
board1.move("e7-e6")
board1.move("d1-d4")