import React, { useState } from 'react'

const CenterCart = () => {

    const [first, setfirst] = useState(0)

    function Increment(){
        setfirst(first+2)
    }

    return (
        <div className='bg-amber-900 min-h-screen w-full flex items-center justify-center'>
            <div className='bg-amber-300 h-[200px] w-[200px] p-4  flex items-center flex-col justify-around rounded-4xl'>
                <div>
                    <h2 className='h-12 w-12 bg-blue-500 flex items-center justify-center rounded-4xl text-white'>{first}</h2>
                </div>
                <button onClick={Increment} className='h-12 w-26 text-2xl bg-blue-500 flex items-center justify-center rounded-2xl text-white'>Click</button>
            </div>
        </div>
    )
}

export default CenterCart
