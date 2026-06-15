import Square from './Square'
import { useState } from 'react'

export default function Board({board, handleClick} ){

    return(
        <div id="board">
        {board.map((item, index)=>(<Square key={index} index={index} value={item} handleClick={() => handleClick(index)}></Square>))}
        </div>
    )
}