import React from 'react'
import Day08Links from '../../links/Day08Links'

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 py-4 shadow-xl">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="text-white font-bold text-xl tracking-wider">React</div>

        <h1 className="text-xl md:text-2xl font-extrabold text-white italic tracking-wider">
          Rendering Methods
        </h1>

        <Day08Links />
      </div>
    </nav>
  )
}

export default Navbar
