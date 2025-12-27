import React from 'react'

const App = () => {

  const scrolling= (elem)=>{
    if(elem>0){
      console.log('seedha scrolling')
    }
    else{
      console.log('ulta scrolling')
    }
  }

  return (
    <div onWheel={(elem)=>[
      scrolling(elem.deltaY)
    ]}>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App
