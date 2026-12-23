import React from 'react'

const Navbar = () => {
  return (
    <>

    <div className='bg-fuchsia-600 p-5 flex text-center justify-between '>
        <div className='bg-cyan-300 p-2 w-20 rounded-2xl'>
            logo
        </div>
        <div className='flex gap-5'>
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>
        </div>
    </div>
    
    </>
  )
}

export default Navbar