import { useState, useRef } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0);
  let tmpCount = useRef(0);

  return (
    <>
      <div>
        <h1>Variables en React</h1>
        <button onClick={() => setCount(tmpCount.current)}>
          count is {count}
        </button>
        <button onClick={() => tmpCount.current++}>
          Click it!
        </button>
        <button onClick={() =>{
          tmpCount.current=0;
          setCount(0);
        }}>
          Reset
        </button>
      </div>
    </>
  )
}

export default App
