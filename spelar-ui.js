"use strict";

const whiteBrainDiv = document.getElementById("white-brain");
const whiteHandDiv = document.getElementById("white-hand");
const blackBrainDiv = document.getElementById("black-brain");
const blackHandDiv = document.getElementById("black-hand");

function resizePlayerUi(boardSize) {
  let uiWidth = boardSize / 2;
  let uiHeight = uiWidth / 2;

  let leftMargin = uiWidth * 0.05;

  whiteBrainDiv.style.width = uiWidth + "px";
  whiteHandDiv.style.width = uiWidth + "px";
  blackBrainDiv.style.width = uiWidth + "px";
  blackHandDiv.style.width = uiWidth + "px";

  whiteBrainDiv.style.height = uiHeight + "px";
  whiteHandDiv.style.height = uiHeight + "px";
  blackBrainDiv.style.height = uiHeight + "px";
  blackHandDiv.style.height = uiHeight + "px";

  whiteBrainDiv.style.top = boardSize - uiHeight + "px";
  whiteHandDiv.style.top = boardSize - uiHeight + "px";
  whiteHandDiv.style.left = boardSize + leftMargin + "px";
  blackHandDiv.style.left = boardSize + leftMargin + "px";

  whiteBrainDiv.style.left = -uiWidth - leftMargin + "px";
  blackBrainDiv.style.left = -uiWidth - leftMargin + "px";
}

function updateGameUi(game) {
  console.log("updateGameUi", game, game.getTurn());
  // Uppdaterar användargränssnittet för spelet

  if (!game.whiteBrainType) {
    blackHandDiv.style.display = "none";
    blackBrainDiv.style.display = "none";
    whiteBrainDiv.style.display = "block";
    whiteHandDiv.style.display = "none";
  } else if (!game.whiteHandType) {
    blackHandDiv.style.display = "none";
    blackBrainDiv.style.display = "none";
    whiteBrainDiv.style.display = "block";
    whiteHandDiv.style.display = "block";
  } else if (!game.blackBrainType) {
    blackHandDiv.style.display = "none";
    blackBrainDiv.style.display = "block";
    whiteBrainDiv.style.display = "block";
    whiteHandDiv.style.display = "block";
  } else if (!game.blackHandType) {
    blackHandDiv.style.display = "block";
    blackBrainDiv.style.display = "block";
    whiteBrainDiv.style.display = "block";
    whiteHandDiv.style.display = "block";
  } else {
    let turn = game.getTurn();
    if (turn.turn === "black-brain") {
      blackHandDiv.style.display = "none";
      blackBrainDiv.style.display = "block";
      whiteBrainDiv.style.display = "none";
      whiteHandDiv.style.display = "none";
      setBrainPieceClassName("black", "brainPieceSelection");
    }
    if (turn.turn === "white-brain") {
      blackHandDiv.style.display = "none";
      blackBrainDiv.style.display = "none";
      whiteBrainDiv.style.display = "block";
      whiteHandDiv.style.display = "none";
      setBrainPieceClassName("white", "brainPieceSelection");
    }
    if (turn.turn === "black-hand") {
      blackHandDiv.style.display = "block";
      blackBrainDiv.style.display = "block";
      whiteBrainDiv.style.display = "none";
      whiteHandDiv.style.display = "none";
    }
    if (turn.turn === "white-hand") {
      blackHandDiv.style.display = "none";
      blackBrainDiv.style.display = "none";
      whiteBrainDiv.style.display = "block";
      whiteHandDiv.style.display = "block";
    }
  }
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
function setBrainPieceClassName(side, className) {
  let p = document.getElementById("p-" + side);
  let n = document.getElementById("n-" + side);
  let b = document.getElementById("b-" + side);
  let r = document.getElementById("r-" + side);
  let q = document.getElementById("q-" + side);
  let k = document.getElementById("k-" + side);

  p.className = className;
  n.className = className;
  b.className = className;
  r.className = className;
  q.className = className;
  k.className = className;
}

function setBrainSelection(game, piece) {
  let side = game.getTurn().side;
  setBrainPieceClassName(side, "brainPieceNotSelected");
  if (piece) {
    document.getElementById(piece + "-" + side).className =
      "brainPieceSelected";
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
  p.className = "brainPieceHidden";

  let n = document.createElement("div");
  n.id = "n-" + side;
  n.className = "brainPieceHidden";
  let b = document.createElement("div");
  b.id = "b-" + side;
  b.className = "brainPieceHidden";
  let r = document.createElement("div");
  r.id = "r-" + side;
  r.className = "brainPieceHidden";
  let q = document.createElement("div");
  q.id = "q-" + side;
  q.className = "brainPieceHidden";
  let k = document.createElement("div");
  k.id = "k-" + side;
  k.className = "brainPieceHidden";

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
