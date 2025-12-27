import { useState } from 'react'

function App() {
  const [num, setCount] = useState('OFF')

  const Toggle=()=>{
    setCount(num=== 'OFF' ? 'ON':'OFF')
  }

  return (
    <div >
    <h2>Initial: {num}</h2>
    <button onClick={Toggle}>Switch</button>
    </div>
  )
}

export default App
