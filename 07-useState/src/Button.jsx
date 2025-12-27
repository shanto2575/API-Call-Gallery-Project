import React from 'react'

const Button = (props) => {
    return (
        <div className="min-h-screen w-full bg-gray-400 flex items-center justify-center">

            <div className="h-[300px] w-[320px] bg-gray-700 text-white text-center rounded-3xl p-6">

                <h1 className="text-6xl mb-8 bg-black h-[100px] w-[100px] flex items-center justify-center mx-auto rounded-3xl">
                    {props.num}
                </h1>

                <div className="flex justify-around gap-2">
                    <button
                        className="bg-red-500 p-3 text-2xl rounded-3xl"
                        onClick={props.Increment}>
                        Increment
                    </button>

                    <button
                        className="bg-blue-500 p-3 text-2xl rounded-3xl"
                        onClick={props.Decrement}>
                        Decrement
                    </button>
                </div>

            </div>

        </div>
    )
}

export default Button
