import React, { useState } from 'react'

const App = () => {

const [text, setText] = useState('')
const [output, setOutput] = useState('')

  const Submitbtn=(e)=>{
    e.preventDefault()
    setOutput('submitted by '+ text)
    setText('')
  }
  return (
    <div>
      <form onSubmit={Submitbtn}>
        <input type='text' value={text} onChange={(e)=>{
          setText(e.target.value)
        }} placeholder='Enter your Name'/>
        <button >submit</button>
        <h2>{output}</h2>
      </form>
      
    </div>
  )
}

export default App
