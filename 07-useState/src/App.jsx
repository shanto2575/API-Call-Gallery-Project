import React, { useState } from 'react'
import Button from './Button'
import CenterCart from './centerCart'


const App = () => {

  const [num, setNum] = useState(0)
  function Increment(){
    setNum (num+1)
  }
  function Decrement(){
    setNum (num-1)
  }
  return (
    <div >
    <Button num={num} Increment={Increment} Decrement={Decrement}/>
    <CenterCart/>
    
    </div>
  )
}

export default App
