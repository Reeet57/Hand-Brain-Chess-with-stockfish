"use strict";

const whiteBrainDiv = document.getElementById("white-brain");
const whiteHandDiv = document.getElementById("white-hand");
const blackBrainDiv = document.getElementById("black-brain");
const blackHandDiv = document.getElementById("black-hand");

const infoText = document.getElementById("info-text");
const hideInfoButton = document.getElementById("hide-info");
const showInfoButton = document.getElementById("show-info");

function showInfo() {
  // Visar information om spelet
  infoText.style.display = "block";
  showInfoButton.style.display = "none";
  hideInfoButton.style.display = "block";
  infoText.textContent =
    "Hand och hjärna är en schackvariant där två spelare samarbetar mot ett annat lag av två spelare. " +
    "En spelare är hjärnan och bestämmer vilken pjäs som ska flyttas (t.ex. springare), " +
    "medan den andra är handen och väljer själv vilket drag som görs med den pjäsen. " +
    "både hjärnan och handen kan vara människa eller dator i detta program." +
    " För att spela, välj först vilken typ av spelare som ska spelas av hjärnorna och händerna för både vit och svart.";
  infoText.style.fontSize = "3.5vmin";
}

hideInfoButton.addEventListener("click", function () {
  infoText.style.display = "none";
  hideInfoButton.style.display = "none";
  showInfoButton.style.display = "block";
});

showInfoButton.addEventListener("click", showInfo);

// visa hjälptexten när sidan laddas
showInfo();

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
      if (game.blackBrainType === "only-hand") {
        blackBrainDiv.style.display = "none";
      } else {
        blackBrainDiv.style.display = "block";
      }
      whiteBrainDiv.style.display = "none";
      whiteHandDiv.style.display = "none";
    }
    if (turn.turn === "white-hand") {
      blackHandDiv.style.display = "none";
      blackBrainDiv.style.display = "none";
      if (game.whiteBrainType === "only-hand") {
        whiteBrainDiv.style.display = "none";
      } else {
        whiteBrainDiv.style.display = "block";
      }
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
  let onlyHandButton = document.createElement("button");

  stockfishButton.innerText = "Dator";
  humanButton.innerText = "Människa";
  onlyHandButton.innerText = "Endast hand";

  function onButtonClick(playerType, playerTypeText) {
    stockfishButton.style.display = "none";
    humanButton.style.display = "none";
    onlyHandButton.style.display = "none";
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
    onButtonClick("human", "Människa");
  };
  onlyHandButton.onclick = function () {
    onButtonClick("only-hand", "Endast hand");
  };

  let buttonContainer = document.createElement("div");
  buttonContainer.className = "buttonContainer";

  buttonContainer.appendChild(stockfishButton);
  buttonContainer.appendChild(humanButton);

  if (uiDiv === whiteBrainDiv || uiDiv === blackBrainDiv) {
    buttonContainer.appendChild(onlyHandButton);
  }

  uiDiv.appendChild(buttonContainer);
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

function isMovable(game, piece) {
  let movesForSelectedPiece = game.chessLogic
    .moves({
      piece: piece,
      verbose: true,
    })
    .map(function (move) {
      return move.lan;
    });
  if (movesForSelectedPiece.length === 0) {
    return false;
  } else {
    return true;
  }
}

function createBrainPieceUi(game, parentDiv, side, piece) {
  let p = document.createElement("div");
  p.id = piece + "-" + side;
  p.className = "brainPieceHidden";

  let pImg = document.createElement("img");
  pImg.src = "img/chesspieces/wikipedia/w" + piece.toUpperCase() + ".png";
  p.appendChild(pImg);

  p.onclick = function () {
    let turn = game.getTurn();
    if (
      turn.side === side &&
      turn.player === "brain" &&
      turn.type === "human" &&
      isMovable(game, piece)
    ) {
      setBrainSelection(game, piece);
    }
  };
  parentDiv.appendChild(p);
}

function createBrainUi(game, uiDiv) {
  let side = "white";
  if (uiDiv === blackBrainDiv) {
    side = "black";
  }
  console.log("createBrainUi", side);

  let container = document.createElement("div");

  container.className = "brainPieceContainer";
  uiDiv.appendChild(container);

  createBrainPieceUi(game, container, side, "p");
  createBrainPieceUi(game, container, side, "n");
  createBrainPieceUi(game, container, side, "b");
  createBrainPieceUi(game, container, side, "r");
  createBrainPieceUi(game, container, side, "q");
  createBrainPieceUi(game, container, side, "k");
}
