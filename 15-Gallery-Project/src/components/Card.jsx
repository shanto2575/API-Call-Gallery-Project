import React from 'react'

const Card = (props) => {
    return (
        <div>
            <div>
                <div key={props.idx} className='h-40 w-40 overflow-hidden '>
                    <a href={props.elem.url} target='_black'>
                        <img src={props.elem.download_url} alt=''
                            className='h-full w-full object-cover rounded-xl'
                        />
                    </a>
                </div>
                <h2 className='mt-2 text-xl text-gray-300'>{props.elem.author}</h2>
            </div>
        </div>
    )
}

export default Card
