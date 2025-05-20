"use strict";

const whiteBrainDiv = document.getElementById("white-brain");
const whiteHandDiv = document.getElementById("white-hand");
const blackBrainDiv = document.getElementById("black-brain");
const blackHandDiv = document.getElementById("black-hand");

const infoText = document.getElementById("info-text");
const hideInfoButton = document.getElementById("hide-info");
const showInfoButton = document.getElementById("show-info");

const gameLogDiv = document.getElementById("game-log");
const gameLogListDiv = document.getElementById("list");

hideInfoButton.addEventListener("click", function () {
  infoText.style.display = "none";
});

showInfoButton.addEventListener("click", function () {
  infoText.style.display = "flex";
});

function resizePlayerUi(boardSize) {
  let uiWidth = boardSize / 2;
  let uiHeight = uiWidth / 2;

  let leftMargin = uiWidth * 0.05;
  let topMargin = uiHeight * 0.05;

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

  gameLogDiv.style.width = uiWidth + "px";
  gameLogDiv.style.height = (boardSize - uiHeight - uiHeight - topMargin - topMargin) + "px";
  gameLogDiv.style.top = uiHeight + topMargin + "px";
  gameLogDiv.style.left = boardSize + leftMargin + "px";
}

function updateGameUi(game) {
  console.log("updateGameUi", game, game.getTurn());
  // Uppdaterar användargränssnittet för spelet
  let waitingOpacity = 0.2;
  let brainSelectedOpacity = 0.7;

  blackHandDiv.style.opacity = waitingOpacity;
  blackBrainDiv.style.opacity = waitingOpacity;
  whiteBrainDiv.style.opacity = waitingOpacity;
  whiteHandDiv.style.opacity = waitingOpacity;
  blackHandDiv.style.display = "block";
  blackBrainDiv.style.display = "block";
  whiteBrainDiv.style.display = "block";
  whiteHandDiv.style.display = "block";

  if (!game.whiteBrainType) {
    whiteBrainDiv.style.opacity = 1;
  } else if (!game.whiteHandType) {
    whiteHandDiv.style.opacity = 1;
  } else if (!game.blackBrainType) {
    blackBrainDiv.style.opacity = 1;
  } else if (!game.blackHandType) {
    blackHandDiv.style.opacity = 1;
  } else {
    let turn = game.getTurn();
    let thinkingWhite = document.getElementById("thinking-white");
    let thinkingBlack = document.getElementById("thinking-black");
    if (game.blackBrainType === "only-hand") {
      blackBrainDiv.style.display = "none";
    }

    if (game.whiteBrainType === "only-hand") {
      whiteBrainDiv.style.display = "none";
    }

    if (turn.side === "white") {
      setBrainPieceClassName("black", "brainPieceHidden");
    }
    if (turn.side === "black") {
      setBrainPieceClassName("white", "brainPieceHidden");
    }

    if (turn.turn === "black-brain") {
      blackBrainDiv.style.opacity = 1;
      setBrainPieceClassName("black", "brainPieceSelection");
    }
    if (turn.turn === "white-brain") {
      whiteBrainDiv.style.opacity = 1;
      setBrainPieceClassName("white", "brainPieceSelection");
    }

    if (turn.turn === "black-hand") {
      blackHandDiv.style.opacity = 1;
      blackBrainDiv.style.opacity = brainSelectedOpacity;
      thinkingBlack.style.display = "block";
    } else {
      thinkingBlack.style.display = "none";
    }
    if (turn.turn === "white-hand") {
      whiteHandDiv.style.opacity = 1;
      whiteBrainDiv.style.opacity = brainSelectedOpacity;
      thinkingWhite.style.display = "block";
    } else {
      thinkingWhite.style.display = "none";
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
  onlyHandButton.innerText = "Ingen hjärna (endast hand)";

  function onButtonClick(playerType, playerTypeText) {
    stockfishButton.style.display = "none";
    humanButton.style.display = "none";
    onlyHandButton.style.display = "none";
    let playerTypeDiv = document.createElement("div");
    playerTypeDiv.innerText = playerTypeText;
    titelDiv.appendChild(playerTypeDiv);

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

    if (uiDiv === whiteBrainDiv || uiDiv === blackBrainDiv) {
      createBrainUi(game, uiDiv);
    }

    if (uiDiv === whiteHandDiv || uiDiv === blackHandDiv) {
      createHandUi(game, uiDiv);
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

function createUi(game) {
createPlayerSelectionUi(game);
gameLogListDiv.innerHTML = "";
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
  pImg.src =
    "img/chesspieces/wikipedia/" + side[0] + piece.toUpperCase() + ".png";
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
function createHandUi(game, uiDiv) {
  let side = "white";
  if (uiDiv === blackHandDiv) {
    side = "black";
  }

  let thinkingGif = document.createElement("img");
  thinkingGif.id = "thinking-" + side;
  thinkingGif.src = "img/thinking.gif";
  thinkingGif.className = "thinkingGif";
  //visas vid ens tur
  thinkingGif.style.display = "none";

  uiDiv.appendChild(thinkingGif);
}
function createBrainUi(game, uiDiv) {
  let side = "white";
  if (uiDiv === blackBrainDiv) {
    side = "black";
  }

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

function addGameLogEntry (game) {
let history = game.chessLogic.history({ verbose: true })
let lastMove = history[history.length - 1];
let moveNumber = history.length + 1;
  if (history.length %2 === 0) {
let black = document.getElementById("move-" + moveNumber);
  black.innerText = lastMove.from + " " + lastMove.to;
  black.className = "black";
  black.onclick = function () {
    game.board.position(lastMove.after);
  };
    return
  }

  let rowNumber = Math.floor(history.length / 2) + 1;

  let entry = document.createElement("div");
  let moveNumberDiv = document.createElement("div");
  let  white = document.createElement("div");
  let black = document.createElement("div");
  black.id = "move-" + (moveNumber + 1);

  entry.className = "entry";
  white.className = "white";
  moveNumberDiv.className = "rowNumber";

moveNumberDiv.innerText = rowNumber + ".";
  white.innerText = lastMove.from + " " + lastMove.to;

  white.onclick = function () {
   game.board.position(lastMove.after);
  };

  


  gameLogListDiv.appendChild(entry);
  entry.appendChild(moveNumberDiv);
  entry.appendChild(white);
  entry.appendChild(black);

 //gameLogDiv.scrollTop = gameLogDiv.scrollHeight;
}