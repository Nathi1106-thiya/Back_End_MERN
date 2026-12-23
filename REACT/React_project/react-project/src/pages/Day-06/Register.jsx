import React from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  const nav = useNavigate()

  return (
    <div className="p-6 space-y-4">
      <div className="text-lg font-semibold text-slate-800">register page</div>
      <div>
        <button
          className="bg-blue-300 p-2 rounded-2xl w-30 hover:bg-blue-400 transition"
          onClick={() => nav('/day-06')}
        >
          back
        </button>
      </div>
    </div>
  )
}

export default Register
