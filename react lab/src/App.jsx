import './style.css'
import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)
    ;
  function add() {
    setCount(count + 1);
  }
  function decrease() {
    setCount(count - 1);
  }
  function reset() {
    setCount(0);
  }
  function decrease() {
    setCount(count - 1);
  }
  
  return (
    <main>
      <p>{count}</p>
      <button onClick={() => add()}>Increment</button>
      <button onClick={() => decrease()}>Decrement</button>
      <button onClick={() => reset()}>Reset</button>
    </main>
  )
}

export default App
