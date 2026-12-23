import React from 'react'
import { Link } from 'react-router-dom'

const Day06Links = () => (
  <div className="flex flex-wrap gap-6 items-center">
    <Link to="/day-06" className="hover:text-yellow-300 font-medium">
      Home
    </Link>

    <Link to="/day-06/content" className="hover:text-yellow-300 font-medium">
      Content
    </Link>

    <Link
      to="/day-06/login"
      className="bg-white text-indigo-700 px-5 py-2 rounded-lg hover:bg-indigo-100 font-semibold"
    >
      Login
    </Link>
  </div>
)

export default Day06Links
