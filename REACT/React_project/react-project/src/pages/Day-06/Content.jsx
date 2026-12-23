import React from 'react'
import { useNavigate } from 'react-router-dom'

const Content = () => {
  const sudha = useNavigate()
  const handleClick = () => {
    sudha('/day-06/login')
    sudha('/day-06')
  }

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Contact</h1>
        <p className="text-slate-600">If any information you want contact me</p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={handleClick}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition"
        >
          Next page
        </button>
        <button
          onClick={handleClick}
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg font-medium transition"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default Content
