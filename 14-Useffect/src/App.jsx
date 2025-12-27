import { Logs } from 'lucide-react';
import React, { useEffect, useState } from 'react'

const App = () => {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  const A=()=>{
    console.log('A is changing');
  }
  const B=()=>{
    console.log('B is changing');
  }

  useEffect(()=>{
    A()
  },[a])

  return (
    <div>
      <h2>A is :{a}</h2>
      <h2>B is :{b}</h2>
      <button onClick={()=>{
        setA(a+1)
      }}> Click A</button>
      <button  onClick={()=>{
        setB(b-1)
      }}> Click B</button>
    </div>
  )
}

export default App