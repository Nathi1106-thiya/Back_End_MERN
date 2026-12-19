import React from 'react'
import { useNavigate } from 'react-router-dom'

const Content = () => {
  const sudha=useNavigate()
  const handleClick=()=>{

    sudha("/login")
    sudha("/")
  }
  return (
   <>
   <div>
    <h1>Contact</h1>
    <p>If any information you want contact me</p>
   </div>
   <div>
    <button onClick={handleClick}>Next page</button>
    <button onClick={handleClick}>Back</button>
   </div>
   </>
  )
}

export default Content
