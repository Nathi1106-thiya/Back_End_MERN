import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
    <div className='bg-fuchsia-500 h-15 flex justify-between items-center '>
        <div className='flex mx-5'>
            logo
        </div>
       <div className='flex gap-10 mx-10'>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
       </div>
    </div>
    </>
  )
}

export default Navbar