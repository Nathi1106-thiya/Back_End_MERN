import React, { useState } from 'react'

const Stateuse = () => {
    let[data,setData]=useState(10)
    // let[count,setCount]=useState(0)
    

    const handleClick=()=>{
        setData(data+1)
    

    }

    const handleDecrement = ()=>{
        setData(data-1)
    }

    const handlereset=()=>{
        setData(0)
    }        


  return (
    <>
    <div>
        <h1>{data}</h1>
        <button onClick={handleClick} className='bg-blue-300 p-2 w-30 rounded-2xl'>increment</button>
        <button onClick={handleDecrement} className='bg-amber-200 p-2 w-30 rounded-2xl'>Decrement</button>
        <button onClick={handlereset} className='bg-emerald-600 p-2 w-30 rounded-2xl'>reset</button>
    </div>
    
    </>
  )
}

export default Stateuse
