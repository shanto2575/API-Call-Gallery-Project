import axios from 'axios'
import { useState } from 'react'

const AxiosAPI = () => {

    const [Data, setData] = useState([])

    const GetData=async()=>{
        const response=await axios.get('https://jsonplaceholder.typicode.com/albums')
        setData(response.data)
    }
    
    return (
        <div>
            <button onClick={GetData}>GET CLICK</button>
            <div>
                {Data.map((elem,idx)=>{
                    return <h3>hello, {elem.title} {elem.id}</h3>
                })}
            </div>
        </div>
    )
}

export default AxiosAPI