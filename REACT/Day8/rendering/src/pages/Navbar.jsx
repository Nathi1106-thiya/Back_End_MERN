
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-10 py-5 shadow-xl">

      <div className="flex justify-between items-center">

        {/* Left Side */}
        <div className="text-white font-bold text-xl tracking-wider">
          React
        </div>

        {/* Center */}
        <h1 className="text-3xl font-extrabold text-white italic tracking-widest">
          Rendering Methods
        </h1>

        {/* Right Side */}
        <div className="flex gap-4">

            <Link to='/' className="bg-cyan-300 text-purple-950 px-5 py-2 rounded-lg font-bold hover:bg-cyan-400 transition shadow-md"
           >Home</Link>

          <Link
            to="/arr"
            className="bg-amber-300 text-purple-950 px-5 py-2 rounded-lg font-bold hover:bg-amber-400 transition shadow-md"
          >
            Array
          </Link>

          <Link
            to="/obj"
            className="bg-pink-300 text-purple-950 px-5 py-2 rounded-lg font-bold hover:bg-pink-400 transition shadow-md"
          >
            Object
          </Link>

          <Link
            to="/arrobj"
            className="bg-cyan-300 text-purple-950 px-5 py-2 rounded-lg font-bold hover:bg-cyan-400 transition shadow-md"
          >
            Arr of Obj
          </Link>
        </div>
      </div>
    </nav>
  )
}
export default Navbar


