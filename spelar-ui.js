"use strict"

const whiteBrainDiv = document.getElementById("white-brain")
const whiteHandDiv = document.getElementById("white-hand")
const blackBrainDiv = document.getElementById("black-brain")
const blackHandDiv = document.getElementById("black-hand")

function resizePlayerUi(boardSize){
    let uiHeight = 125
    whiteBrainDiv.style.top = (boardSize - uiHeight) +"px"
    whiteHandDiv.style.top = (boardSize - uiHeight) +"px"
    whiteHandDiv.style.left = boardSize +"px"
    blackHandDiv.style.left = boardSize +"px"
}
function createPlayerUi(uiDiv){
    // Tar bort tidigare ui element
    uiDiv.innerHTML = ""

    let titelDiv = document.createElement("div")
    titelDiv.className = "titel"
    if (uiDiv === whiteBrainDiv){
        titelDiv.innerText = "Vit hjärna"
    }
    if (uiDiv === whiteHandDiv){
        titelDiv.innerText = "Vit hand"
    }
    if (uiDiv === blackBrainDiv){
        titelDiv.innerText = "Svart hjärna"
    }
    if (uiDiv === blackHandDiv){
        titelDiv.innerText = "Svart hand"
    }

    uiDiv.appendChild(titelDiv)

    let stockfishButton = document.createElement("button")
    let humanButton = document.createElement("button")
    stockfishButton.innerText = "Dator"
    humanButton.innerText = "Spelare"

    stockfishButton.onclick = function (){
        stockfishButton.style.display = "none"
        humanButton.style.display = "none"
        let playerTypeDiv = document.createElement("div")
        playerTypeDiv.innerText = "Dator"
        titelDiv.appendChild(playerTypeDiv)
        if (uiDiv === whiteBrainDiv || uiDiv === blackBrainDiv) {
            createBrainUi(uiDiv)
        }  

        if (uiDiv === whiteBrainDiv){
            currentGame.whiteBrainType = "stockfish"
        }
        if (uiDiv === whiteHandDiv){
           currentGame.whiteHandType = "stockfish"
        }
        if (uiDiv === blackBrainDiv){
            currentGame.blackBrainType = "stockfish"
        }
        if (uiDiv === blackHandDiv){
            currentGame.blackHandType = "stockfish"
        }
        
    }
    humanButton.onclick = function (){
        stockfishButton.style.display = "none"
        humanButton.style.display = "none"
        let playerTypeDiv = document.createElement("div")
        playerTypeDiv.innerText = "Spelare"
        titelDiv.appendChild(playerTypeDiv)
        if (uiDiv === whiteBrainDiv || uiDiv === blackBrainDiv) {
            createBrainUi(uiDiv)
        }

        if (uiDiv === whiteBrainDiv){
            currentGame.whiteBrainType = "human"
        }
        if (uiDiv === whiteHandDiv){
           currentGame.whiteHandType = "human"
        }
        if (uiDiv === blackBrainDiv){
            currentGame.blackBrainType = "human"
        }
        if (uiDiv === blackHandDiv){
            currentGame.blackHandType = "human"
        }
    }
    

    uiDiv.appendChild(stockfishButton)
    uiDiv.appendChild(humanButton)

   
}
function createPlayerSelectionUi(){
    createPlayerUi(whiteBrainDiv)
    createPlayerUi(whiteHandDiv)
    createPlayerUi(blackBrainDiv)
    createPlayerUi(blackHandDiv)
}

function createBrainUi(uiDiv){
    let p = document.createElement("div")
    let n = document.createElement("div")
    let b = document.createElement("div")
    let r = document.createElement("div")
    let q = document.createElement("div")
    let k = document.createElement("div")

    p.innerText = "Bonde"
    n.innerText = "Springare"
    b.innerText = "Löpare"
    r.innerText = "Torn"
    q.innerText = "Dam"
    k.innerText = "Kung"

    p.onclick = function(){

    }

    uiDiv.appendChild(p)
    uiDiv.appendChild(n)
    uiDiv.appendChild(b)
    uiDiv.appendChild(r)
    uiDiv.appendChild(q)
    uiDiv.appendChild(k)
}