import React, { useState } from "react";

// const App=()=>{

//     const [num, setNum] = useState({name:'shanto',age:24})

//     const btn=()=>{
//         const New={...num};
//         New.name='debo'
//         New.age=44;
//         setNum(New)
//     } 
//     const Newbtn=()=>{
//         const NewArr={...num};
//         NewArr.name='shraddha'
//         NewArr.age=32;
//         setNum(NewArr)
//     }


//     return(
//         <div>
//             <h2>{num.name},{num.age}</h2>
//             <button onClick={btn}>click</button>
//             <button onClick={Newbtn}>click</button>
//         </div>
//     )
// }


// Array

// const App=()=>{

//     const [num, setNum] = useState([33,66,88,99])

//     const btn=()=>{
//         const New=[...num];
//         New.push(77)
//         setNum(New)
//     } 

//     return(
//         <div>
//             <h2> { num }</h2>
//             <button onClick={btn}>click</button>
//         </div>
//     )
// }



const App=()=>{

    const [num, setNum] = useState(10)

    const btn=()=>{
        setNum(num+1)
        setNum(prev=>(prev+1))
        
    } 

    return(
        <div>
            <h2> { num }</h2>
            <button onClick={btn}>click</button>
        </div>
    )
}

export default App