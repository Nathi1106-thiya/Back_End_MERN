import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const nav=useNavigate()
   const handleclick=()=>{
     nav("/")
   }
  return (
  <>
 <div className='bg-blue-400 h-100 p-10 gap-10'>
     <h2>about</h2>
  <button className='bg-black text-white p-2 rounded-2xl' onClick={handleclick}> move to back</button>
 </div>
  </>
  )
}

export default About

//  onClick={() => navigate("/about")}