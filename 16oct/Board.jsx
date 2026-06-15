import Square from './Square.jsx'

export default function Board ({board, handleClick}) {
  return (<div id="board">
    {board.map((item, index) => <Square key={index} index={index} value={item} handleClick={handleClick} />)} 
  </div>);
}