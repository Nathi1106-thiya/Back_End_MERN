import React from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const nav=useNavigate()
  return (
    <>
    <div>
      register page
    </div>
    <div>
        <button className='bg-blue-300 p-2 rounded-2xl w-30' onClick={()=>nav("/")}>back</button>
    </div>
    </>
    
  )
}

export default Register
