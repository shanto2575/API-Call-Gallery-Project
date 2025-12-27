import React from 'react'

const App = () => {

  const submitbtn = (e) => {
    e.preventDefault()
    console.log('from Submitted');

  }
  return (
    <div>
      <form onSubmit={(e) => {
        submitbtn(e)
      }}>
        <input type='text' placeholder='Enter your Name' />
        <button>Submit</button>
      </form>
    </div>
  )
}
export default App