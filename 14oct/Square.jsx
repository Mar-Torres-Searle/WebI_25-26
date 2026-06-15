export default function Square({index, value, handleClick}) {
  return (
    <button id={`id${index}`} onClick={()=>handleClick(index)}>{value}</button>
  )
}