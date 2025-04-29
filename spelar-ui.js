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
    }
    humanButton.onclick = function (){
        stockfishButton.style.display = "none"
        humanButton.style.display = "none"
        let playerTypeDiv = document.createElement("div")
        playerTypeDiv.innerText = "Spelare"
        titelDiv.appendChild(playerTypeDiv)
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