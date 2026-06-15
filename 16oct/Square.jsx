export default function Square({index, value, handleClick}) {
  const disabled = (value !== '')
  return (
    <button id={`id${index}`} onClick={()=>handleClick(index)} disabled={disabled}>{value}</button>
  )
}