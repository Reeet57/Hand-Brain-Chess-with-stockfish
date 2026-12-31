"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *21/5-2025 version 1.1
 *gjort av Walter Wingh
 **********************************************************************/

import { Chess } from "https://unpkg.com/chess.js@1.1.0/dist/esm/chess.js";

const gameStatusDiv = document.getElementById("game-status");

// Element för promoveringsmenyn
const promoDiv = document.getElementById("promo");
const promoQueenDiv = document.getElementById("promo-queen");
const promoRookDiv = document.getElementById("promo-rook");
const promoBishopDiv = document.getElementById("promo-bishop");
const promoKnightDiv = document.getElementById("promo-knight");
const promoCancelDiv = document.getElementById("promo-cancel");

function newGameState(board) {
  return {
    board: board,
    chessLogic: new Chess(), // Skapar en ny instans av schacklogiken
    whiteBrainType: undefined,
    whiteHandType: undefined,
    blackBrainType: undefined,
    blackHandType: undefined,
    strengthConfirmed: false,
    whiteBrainPiece: undefined,
    blackBrainPiece: undefined,
    viewingHistoricMoveNumber: undefined,

    makeHandMove: function (move) {
      setBrainSelection(this, undefined); // Avmarkerar den valda pjäsen
      this.chessLogic.move(move); // Gör draget i schacklogiken
      updateBoardPosition(); // Uppdaterar brädets position
      addGameLogEntry(this);
    },

    isGameStarted: function () {
      return (
        this.whiteBrainType &&
        this.whiteHandType &&
        this.blackBrainType &&
        this.blackHandType
      );
    },

    updateGame: function () {
      if (this.isGameStarted()) {
        updateBoardPosition();
      } else {
        updateGameUi(this);
      }
    },

    getTurn: function () {
      let side = "white";
      let player = "brain";
      let type = "human";
      let selectedPiece = undefined;
      if (this.chessLogic.turn() === "b") {
        side = "black";
        if (this.blackBrainPiece) {
          player = "hand";
          type = this.blackHandType;
          selectedPiece = this.blackBrainPiece;
        } else if (this.blackBrainType === "only-hand") {
          player = "hand";
          type = this.blackHandType;
          selectedPiece = "any";
        } else {
          player = "brain";
          type = this.blackBrainType;
        }
      } else {
        side = "white";
        if (this.whiteBrainPiece) {
          player = "hand";
          type = this.whiteHandType;
          selectedPiece = this.whiteBrainPiece;
        } else if (this.whiteBrainType === "only-hand") {
          player = "hand";
          type = this.whiteHandType;
          selectedPiece = "any";
        } else {
          player = "brain";
          type = this.whiteBrainType;
        }
      }
      return {
        turn: side + "-" + player,
        side, // Hämtar den aktuella spelaren (vit eller svart)
        player,
        type,
        selectedPiece,
      };
    },
  };
}

let currentGame = newGameState(undefined);

// Mappning av kolumnbokstäver till radnummer
let rankToRowNumber = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8 };

// Konverterar en ruta (t.ex. "e8") till kolumn så att e blir 5
function squareToColNumber(square) {
  let rank = square[0];
  return rankToRowNumber[rank];
}

// Konverterar en ruta (t.ex. "e8") till radnummer
function squareToRowNumber(square) {
  let file = square[1];
  return parseInt(file, 10);
}

function getSideName(side) {
  if (side === "w") {
    return "White";
  } else {
    return "Black";
  }
}

// Konfiguration för schackbrädet
let config = {
  position: "start", // Startposition för schackbrädet
  draggable: true, // Gör pjäserna dragbara med musen

  onDragStart: function (source, piece, position, orientation) {
    if (currentGame.isGameStarted() && !currentGame.strengthConfirmed) {
      return false;
    }
    let turn = currentGame.getTurn();
    if (turn.player === "brain") {
      return false; // Förhindra dragning om det är hjärnans tur
    }
    if (!currentGame.chessLogic.fen().startsWith(currentGame.board.fen())) {
      console.log("brädet är ej i rätt position");
      return false; // Förhindra dragning om brädet inte är i rätt position
    }
  },

  onDrop: function (source, target, sideAndPiece, newPosition, oldPosition) {
    if (currentGame.isGameStarted() && !currentGame.strengthConfirmed) {
      return "snapback";
    }
    let turn = currentGame.getTurn();
    if (turn.player === "brain") {
      return "snapback";
    }
    // Hämta giltiga drag från vald ruta
    let validMoves = currentGame.chessLogic
      .moves({ square: source, verbose: true })
      .filter((move) => move.to === target);

    // Om draget inte är giltigt, återställ pjäsen
    if (validMoves.length === 0) {
      return "snapback";
    }

    let piece = sideAndPiece[1].toLowerCase();

    if (turn.selectedPiece !== "any" && piece !== turn.selectedPiece) {
      // man får bara flytta den valda pjäsen
      return "snapback";
    }

    // Hantera promovering om draget är en promotion
    if (validMoves[0].isPromotion()) {
      showPromoAtSquare(
        squareToRowNumber(target),
        squareToColNumber(target),
        function (choice) {
          if (choice) {
            currentGame.makeHandMove({
              from: source,
              to: target,
              promotion: choice,
            });
          } else {
            // Om inget val görs, återställ pjäsen till sin ursprungliga position
            updateBoardPosition();
          }
        }
      );
      return;
    }

    currentGame.makeHandMove({ from: source, to: target });
  },
};

// Skapar schackbrädet med konfigurationen
currentGame.board = Chessboard("board", config);

// Uppdaterar brädets position
function updateBoardPosition() {
  currentGame.board.position(currentGame.chessLogic.fen(), false);

  if (currentGame.chessLogic.isGameOver()) {
    if (currentGame.chessLogic.isDraw()) {
      gameStatusDiv.innerText = "Draw";
    } else {
      gameStatusDiv.innerText =
        getSideName(currentGame.chessLogic.turn()) + " loses";
    }
    return;
  }

  let turn = currentGame.getTurn();

  updateGameUi(currentGame);

  if (!currentGame.strengthConfirmed) {
    return;
  }

  if (turn.type === "stockfish") {
    if (turn.player === "brain") {
      // Beräknar bästa draget med hjälp av Stockfish
      getBestMove(currentGame.chessLogic.fen(), undefined, function (bestMove) {
        let piece = currentGame.chessLogic.get(bestMove.from).type;
        setBrainSelection(currentGame, piece);
      });
    }
    if (turn.player === "hand") {
      // Om det är handens tur, hämta giltiga drag för handen
      let movesForSelectedPiece;
      if (turn.selectedPiece !== "any") {
        movesForSelectedPiece = currentGame.chessLogic
          .moves({ piece: turn.selectedPiece, verbose: true })
          .map(function (move) {
            return move.lan;
          });
      }

      getBestMove(
        currentGame.chessLogic.fen(),
        movesForSelectedPiece,
        function (bestMove) {
          currentGame.makeHandMove(bestMove);
        }
      );
    }
  }
}

document.getElementById("confirm-strength").addEventListener("click", function () {
  if (!currentGame.isGameStarted()) {
    return;
  }

  currentGame.strengthConfirmed = true;
  document.getElementById("strength-slider").disabled = true;
  updateBoardPosition();
});

// Beräknar storleken på schackbrädet baserat på fönstrets storlek
function getBoardSize() {
  const mobileLayout = window.matchMedia("(max-width: 700px)").matches;
  let maxWidth = window.innerWidth * (mobileLayout ? 0.94 : 0.45);
  let maxHeight = window.innerHeight * (mobileLayout ? 0.72 : 0.8);

  return Math.min(maxWidth, maxHeight);
}

// Visar promoveringsmenyn vid en specifik ruta
function showPromoAtSquare(row, column, onComplete) {
  let left = ((column - 1) / 8) * getBoardSize();
  let top = ((8 - row) / 8) * getBoardSize();

  promoDiv.style.left = left + "px";
  promoDiv.style.top = top + "px";
  promoDiv.style.display = "block";

  // Funktioner för att hantera val av pjäs vid promovering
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

  // Avslutar promoveringen och döljer menyn
  function completePromo(choice) {
    promoDiv.style.display = "none";
    promoQueenDiv.removeEventListener("click", onQueenClick);
    promoRookDiv.removeEventListener("click", onRookClick);
    promoBishopDiv.removeEventListener("click", onBishopClick);
    promoKnightDiv.removeEventListener("click", onKnightClick);
    promoCancelDiv.removeEventListener("click", onCancelClick);
    onComplete(choice);
  }

  // Lägg till eventlyssnare för varje knapp i promoveringsmenyn
  promoQueenDiv.addEventListener("click", onQueenClick);
  promoRookDiv.addEventListener("click", onRookClick);
  promoBishopDiv.addEventListener("click", onBishopClick);
  promoKnightDiv.addEventListener("click", onKnightClick);
  promoCancelDiv.addEventListener("click", onCancelClick);
}

// Justerar storleken på schackbrädet och centrerar det i fönstret
function resizeBoard() {
  const boarddiv = document.getElementById("container");
  const strengthControl = document.getElementById("strength-control");
  const mobileLayout = window.matchMedia("(max-width: 700px)").matches;
  const boardSize = getBoardSize();
  boarddiv.style.width = boardSize + "px";
  boarddiv.style.marginLeft = (window.innerWidth - boardSize) / 2 + "px";
  boarddiv.style.marginTop = mobileLayout
    ? Math.max(48, window.innerHeight * 0.03) + "px"
    : (window.innerHeight - boardSize) / 2 + "px";
  gameStatusDiv.style.top = mobileLayout ? boardSize * 0.45 + "px" : "";
  currentGame.board.resize();

  if (!mobileLayout) {
    strengthControl.style.width = boardSize * 0.09 + "px";
    strengthControl.style.height = boardSize * 0.4 + "px";
    strengthControl.style.left = -boardSize * 0.48 + "px";
    strengthControl.style.top = boardSize * 0.34 + "px";
  }

  // Justerar storleken på promoveringsmenyn
  let squareSize = boardSize / 8;
  promoDiv.style.width = squareSize + "px";

  // Uppdaterar spelar uin
  resizePlayerUi(boardSize, mobileLayout);
}
window.addEventListener("resize", resizeBoard);
resizeBoard();

// Startar ett nytt spel
function playGame() {
  // Skapar ett nytt schackspel
  currentGame = newGameState(currentGame.board);
  document.getElementById("strength-slider").disabled = false;
  document.getElementById("confirm-strength").hidden = true;
  const strengthControl = document.getElementById("strength-control");
  strengthControl.dataset.gameStarted = "false";
  strengthControl.hidden = true;

  //tar bort eventuell game over text
  gameStatusDiv.innerText = "";

  createUi(currentGame);

  currentGame.board.start(true); // Återställer brädet till startpositionen
  updateBoardPosition(); // Uppdaterar brädets position
}
document.getElementById("start").addEventListener("click", playGame);
playGame(); // Startar spelet vid sidladdning
