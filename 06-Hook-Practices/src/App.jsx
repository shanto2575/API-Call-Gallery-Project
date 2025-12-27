import React, { useState } from 'react'
import Backup from './Backup'

const App = () => {

  const [num, setNum] = useState(0);

  const Increment=()=>{
    setNum(num+1)
  }

  const Decrement=()=>{
    setNum(num-1)
  }
  const Reset=()=>{
    setNum(0)
  }
  return (
  <Backup user={num} Increment={Increment} Decrement={Decrement} Reset={Reset}/>
  )
}

export default App