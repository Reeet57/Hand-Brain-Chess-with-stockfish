"use strict";
/*********************************************************************
 *Ett program där man kan spela hand och hjärna schackvarianten
 *med en maxdator som hjärna
 *27/2-2025 version 0.2
 *gjort av Walter Wingh
 **********************************************************************/


function isWhite(piece){
 return piece[0] === "w"
}
//bestämer om en pjäs är svart eller vit

const gameState = {
  whiteTurn:true
}
//vems drag det är

 var config = {
  position: 'start',
  draggable:true,
  onDrop: (source, target, piece)=>{
    if(isWhite(piece)!==gameState.whiteTurn){
      return "snapback"
    }
    gameState.whiteTurn = !gameState.whiteTurn
  } 
}
// configurerar allt som finns i javascriptslänkarna

var board = Chessboard('board', config)

function resizeBoard(){
  const boarddiv = document.getElementById("container")
  const size = Math.min(window.innerHeight, window.innerWidth)*0.8
  boarddiv.style.width= size+"px"
  boarddiv.style.marginLeft = ((window.innerWidth - size)/2)+"px"
  boarddiv.style.marginTop = ((window.innerHeight - size)/2)+"px"
  board.resize()
}
window.addEventListener("resize", resizeBoard) 
resizeBoard()
// ger schackbrädets storlek. marginalen fick jag genom att ta (totala bredden minus brädets storlek) delat med två

function playGame(){
board.start(true)
gameState.whiteTurn = true


}
document.getElementById("start").addEventListener("click", playGame)
playGame()
// knapp för at starta om brädet