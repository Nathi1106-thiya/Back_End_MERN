import React from 'react'
import { Link } from 'react-router-dom'

const Day08Links = () => (
  <div className="flex flex-wrap gap-3">
    <Link
      to="/day-08"
      className="bg-cyan-300 text-purple-950 px-4 py-2 rounded-lg font-bold hover:bg-cyan-400 transition shadow-md"
    >
      Home
    </Link>

    <Link
      to="/day-08/arr"
      className="bg-amber-300 text-purple-950 px-4 py-2 rounded-lg font-bold hover:bg-amber-400 transition shadow-md"
    >
      Array
    </Link>

    <Link
      to="/day-08/obj"
      className="bg-pink-300 text-purple-950 px-4 py-2 rounded-lg font-bold hover:bg-pink-400 transition shadow-md"
    >
      Object
    </Link>

    <Link
      to="/day-08/arrobj"
      className="bg-cyan-300 text-purple-950 px-4 py-2 rounded-lg font-bold hover:bg-cyan-400 transition shadow-md"
    >
      Arr of Obj
    </Link>
  </div>
)

export default Day08Links
