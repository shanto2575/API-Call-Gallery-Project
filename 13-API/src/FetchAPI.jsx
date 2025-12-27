import React from 'react'

const FetchAPI = () => {
    const GetData = async () => {
        const Data = await fetch('https://jsonplaceholder.typicode.com/photos/1')
        const Detail = await Data.json()
        console.log(Detail)
    }
    return (
        <div>
            <button onClick={GetData}>Get Click</button>
        </div>
    )
}


export default FetchAPI
