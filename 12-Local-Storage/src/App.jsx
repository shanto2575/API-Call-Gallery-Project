import React from 'react'

const App = () => {

    // set Items
    localStorage.setItem('name','shanto dev sharma')
    localStorage.setItem('age',33)
    localStorage.setItem('remove','remove')
    
    //remove Item
    localStorage.removeItem('remove')
    
    //check item
    const Name=localStorage.getItem('name')
    console.log(Name)

    // object add
const Obj={
    name:'shanto dev sharma',
    age:'23',
    skill:'javaScript'
}
localStorage.setItem('Obj',JSON.stringify(Obj))

const ObjValue=JSON.parse(localStorage.getItem('Obj'))
console.log(ObjValue)

    return (
        <div>
            
        </div>
    )
}

export default App