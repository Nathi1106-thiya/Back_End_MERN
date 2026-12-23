import React from 'react'
import Day06Links from '../../links/Day06Links'

const Navbar = () => {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4 bg-indigo-700 text-white px-6 py-4 shadow-lg">
      <div>
        <h1 className="text-2xl font-bold">Student Portal</h1>
      </div>
      <Day06Links />
    </div>
  )
}

export default Navbar
