import React, { useEffect, useState } from 'react'
import axios from 'axios';
import Card from './components/Card';

const App = () => {

    const [Data, setData] = useState([])
    const [Loading, setLoading] = useState(true)
    const [index, setindex] = useState(1)
    const GetData = async () => {
        const Response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=40`)
        try{
        setLoading(false)
    }catch(error){
        console.log(error)
    }
    finally{
        setData(Response.data)
    }
}
    useEffect(function () {
        GetData()
    }, [index])

    return (
        <div className='bg-black flex flex-col text-white min-h-screen'>
            <div>
                <h2 className='fixed p-1 text-red-600'>{index}</h2>
                <div className='h-[90vh] flex flex-wrap justify-between gap-4 p-4 '>
                    {Loading ? (<p>Loading.....</p>) :
                        Data.length === 0 ?
                            (<p className='text-gray-300 font-bold text-lg absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading......</p>) :
                            (Data.map((elem, idx) => {
                                return (
                                    <Card elem={elem} idx={idx}/>
                                )
                            }))
                    }
                </div>
                <div className='flex justify-center items-center gap-5'>
                    <button
                    style={{opacity:index==1?0.3:1}} 
                    onClick={()=>{
                        if(index>1){
                            setindex(index-1)
                            setData('')
                        }
                    }} className='text-sm bg-amber-600 px-3 py-1 mt-4 mb-3 rounded active:scale-95 cursor-pointer text-black'>Prev</button>
                    <h2>Page {index}</h2>
                    <button onClick={()=>{
                        setindex(index+1)
                        setData('')
                    }} className='text-sm bg-amber-600 px-3 py-1 mt-4 mb-3 rounded active:scale-95 cursor-pointer text-black'>Next</button>
                </div>
            </div>
        </div>
    )
}

export default App