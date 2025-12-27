import React from 'react'
import Card from '../components/card';

const App = () => {
  return (
    <div className='parents'>
      <Card user='Shanto Sharma' img="https://plus.unsplash.com/premium_photo-1760544962324-6baac83843dd?q=80&w=1655&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
      <Card user='Debo Sharma' img='https://plus.unsplash.com/premium_photo-1727805664106-b76f1ecad1e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8MjAyNXxlbnwwfHwwfHx8MA%3D%3D' />
    </div>
  )
}
export default App;