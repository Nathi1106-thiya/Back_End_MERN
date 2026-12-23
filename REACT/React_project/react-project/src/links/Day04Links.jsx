import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Day04Links = () => {
  const navClass = ({ isActive }) =>
    isActive
      ? 'text-cyan-400 font-bold border-b-2 border-cyan-400 pb-1'
      : 'hover:text-cyan-400 transition duration-300'

  return (
    <div className="flex flex-wrap items-center gap-6">
      <Link to="/day-04" className="hover:text-cyan-400 transition duration-300">
        Home
      </Link>

      <NavLink to="/day-04/about" className={navClass}>
        About
      </NavLink>

      <NavLink to="/day-04/contact" className={navClass}>
        Contact
      </NavLink>

      <NavLink to="/day-04/student" className={navClass}>
        Students
      </NavLink>
    </div>
  )
}

export default Day04Links
