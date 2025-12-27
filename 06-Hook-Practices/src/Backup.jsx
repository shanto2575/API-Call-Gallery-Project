import React from 'react'

const Backup = (props) => {
    return (
        <div>
            <div className='p-11 m-5'>
                <h1 className=' ml-59 text-white bg-black h-25 w-25 object-fill rounded-full flex items-center justify-center  '>{props.user}</h1>
                <button className='bg-blue-500 rounded-full p-4 m-5'onClick={props.Increment}>➕Increment➕</button>
                <button className='bg-blue-500 rounded-full p-4 m-5' onClick={props.Decrement}>➖Decrement➖</button>
                <button className='bg-blue-500 rounded-full p-4 m-5' onClick={props.Reset}>Reset</button>
            </div>
        </div>
    )
}

export default Backup