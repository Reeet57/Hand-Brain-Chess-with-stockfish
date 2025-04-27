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
function createPlayerUi(player){
    let titelDiv = document.createElement("div")
    titelDiv.innerText = player
    document.getElementById(player).appendChild(titelDiv)
}
function createPlayerSelectionUi(){
    createPlayerUi("white-brain")
    createPlayerUi("white-hand")
    createPlayerUi("black-brain")
    createPlayerUi("black-hand")
}