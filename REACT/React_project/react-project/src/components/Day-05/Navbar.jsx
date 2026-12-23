import React from 'react'
import Day05Links from '../../links/Day05Links'

const Navbar = () => {
  return (
    <div className="bg-fuchsia-500 h-15 flex justify-between items-center text-white font-medium">
      <div className="flex mx-5 font-bold">logo</div>
      <Day05Links />
    </div>
  )
}

export default Navbar
