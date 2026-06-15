import Square from './Square.jsx'
import {useState} from 'react'

export default function Board () {
  const [moves, setMoves] = useState([]);
  const board = Array(9).fill('');

  moves.forEach(item => board[item[0]] = item[1]);

  const handleClick = (index) => {
    setMoves([...moves, [index, 'X']]);
  }

  return (<div id="board">
    {board.map((item, index) => <Square index={index} value={item} handleClick={handleClick} />)} 
  </div>);
}