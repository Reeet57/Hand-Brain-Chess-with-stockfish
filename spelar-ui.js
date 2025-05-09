"use strict";

const whiteBrainDiv = document.getElementById("white-brain");
const whiteHandDiv = document.getElementById("white-hand");
const blackBrainDiv = document.getElementById("black-brain");
const blackHandDiv = document.getElementById("black-hand");

function resizePlayerUi(boardSize) {
  let uiHeight = 125;
  whiteBrainDiv.style.top = boardSize - uiHeight + "px";
  whiteHandDiv.style.top = boardSize - uiHeight + "px";
  whiteHandDiv.style.left = boardSize + "px";
  blackHandDiv.style.left = boardSize + "px";
}
function createPlayerUi(game, uiDiv) {
  // Tar bort tidigare ui element
  uiDiv.innerHTML = "";

  let titelDiv = document.createElement("div");
  titelDiv.className = "titel";
  if (uiDiv === whiteBrainDiv) {
    titelDiv.innerText = "Vit hjärna";
  }
  if (uiDiv === whiteHandDiv) {
    titelDiv.innerText = "Vit hand";
  }
  if (uiDiv === blackBrainDiv) {
    titelDiv.innerText = "Svart hjärna";
  }
  if (uiDiv === blackHandDiv) {
    titelDiv.innerText = "Svart hand";
  }

  uiDiv.appendChild(titelDiv);

  let stockfishButton = document.createElement("button");
  let humanButton = document.createElement("button");
  stockfishButton.innerText = "Dator";
  humanButton.innerText = "Spelare";

  function onButtonClick(playerType, playerTypeText) {
    stockfishButton.style.display = "none";
    humanButton.style.display = "none";
    let playerTypeDiv = document.createElement("div");
    playerTypeDiv.innerText = playerTypeText;
    titelDiv.appendChild(playerTypeDiv);
    if (uiDiv === whiteBrainDiv || uiDiv === blackBrainDiv) {
      createBrainUi(game, uiDiv);
    }

    if (uiDiv === whiteBrainDiv) {
      game.whiteBrainType = playerType;
    }
    if (uiDiv === whiteHandDiv) {
      game.whiteHandType = playerType;
    }
    if (uiDiv === blackBrainDiv) {
      game.blackBrainType = playerType;
    }
    if (uiDiv === blackHandDiv) {
      game.blackHandType = playerType;
    }

    game.updateGame();
  }

  stockfishButton.onclick = function () {
    onButtonClick("stockfish", "Dator");
  };
  humanButton.onclick = function () {
    onButtonClick("human", "Spelare");
  };

  uiDiv.appendChild(stockfishButton);
  uiDiv.appendChild(humanButton);
}
function createPlayerSelectionUi(game) {
  createPlayerUi(game, whiteBrainDiv);
  createPlayerUi(game, whiteHandDiv);
  createPlayerUi(game, blackBrainDiv);
  createPlayerUi(game, blackHandDiv);
}

function setBrainSelection(game, piece) {
  let side = game.getTurn().side;
  let p = document.getElementById("p-" + side);
  let n = document.getElementById("n-" + side);
  let b = document.getElementById("b-" + side);
  let r = document.getElementById("r-" + side);
  let q = document.getElementById("q-" + side);
  let k = document.getElementById("k-" + side);

  p.style.backgroundColor = "white";
  n.style.backgroundColor = "white";
  b.style.backgroundColor = "white";
  r.style.backgroundColor = "white";
  q.style.backgroundColor = "white";
  k.style.backgroundColor = "white";

  if (piece) {
    document.getElementById(piece + "-" + side).style.backgroundColor =
      "lightblue";
  }

  if (side === "white") {
    game.whiteBrainPiece = piece;
  } else {
    game.blackBrainPiece = piece;
  }

  game.updateGame();
}

function createBrainUi(game, uiDiv) {
  let side = "white";
  if (uiDiv === blackBrainDiv) {
    side = "black";
  }

  let p = document.createElement("div");
  p.id = "p-" + side;
  let n = document.createElement("div");
  n.id = "n-" + side;
  let b = document.createElement("div");
  b.id = "b-" + side;
  let r = document.createElement("div");
  r.id = "r-" + side;
  let q = document.createElement("div");
  q.id = "q-" + side;
  let k = document.createElement("div");
  k.id = "k-" + side;

  p.innerText = "Bonde";
  n.innerText = "Springare";
  b.innerText = "Löpare";
  r.innerText = "Torn";
  q.innerText = "Dam";
  k.innerText = "Kung";

  function selectPiece(piece) {
    let turn = game.getTurn();
    if (
      turn.side === side &&
      turn.player === "brain" &&
      turn.type === "human"
    ) {
      setBrainSelection(game, piece);
    }
  }

  p.onclick = function () {
    selectPiece("p");
  };
  n.onclick = function () {
    selectPiece("n");
  };

  b.onclick = function () {
    selectPiece("b");
  };

  r.onclick = function () {
    selectPiece("r");
  };

  q.onclick = function () {
    selectPiece("q");
  };

  k.onclick = function () {
    selectPiece("k");
  };

  uiDiv.appendChild(p);
  uiDiv.appendChild(n);
  uiDiv.appendChild(b);
  uiDiv.appendChild(r);
  uiDiv.appendChild(q);
  uiDiv.appendChild(k);
}
