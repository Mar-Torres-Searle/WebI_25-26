
import './App.css'
import Board from './components/Board'
import Winner from './components/Winner'
import { useState } from 'react'

const winnerChoices = [[0,1,2], [3,4,5], [6,7,8],[0,3,6], [1,4,7], [2,5,8], [0, 4, 8], [2,4,6]];
const checkPlayer = (board, choices, player) => {
  return choices.some((item) => (board[item[0]] === board[item[1]] 
    && board[item[1]] === board[item[2]] && board[item[0]] === player));
}

const checkWinner = (board, winnerChoices) => {
  let winner = null;
  if (checkPlayer(board, winnerChoices, 'X'))
    winner = 'X';
    else if (checkPlayer(board, winnerChoices, 'O'))
    winner = 'O';
  else if (board.reduce((acc, item) => (item != '') ? acc : acc -1, 9) == 9)
    winner = 'Empate';
  return winner;
}

function App() {
  const[moves, setMoves] = useState([])
  const board = Array(9).fill('');
  moves.forEach(item => board[item[0]] = item[1]);
  const nextPlayer=(moves.length % 2) ? 'O' : 'X';

  const handleClick = (index)=>{
    console.log("Boton pulsado");
    setMoves([...moves, [index, nextPlayer]]);
  }

  const handleNewGame = () =>{
    setMoves([]);
  }
  const winner = checkWinner(board, winnerChoices);


  // && solo se ejecuta si lo primero es true
  return(<> 
    <Winner player={winner} onOk={handleNewGame}></Winner>
    <h1>Tic Tac Toe</h1>
    <li>Next player: {nextPlayer}</li>
    <Board board={board} handleClick={handleClick}/>
  </>
  )
  
}

export default App
