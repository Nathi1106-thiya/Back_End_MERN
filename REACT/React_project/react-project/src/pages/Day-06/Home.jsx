import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const nathi = useNavigate()

  return (
    <div className="p-6 space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">This is home</h1>
        <p className="text-slate-600">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi minima praesentium
          impedit earum dolor voluptatum accusantium cum rem. Quaerat esse commodi tenetur quibusdam
          aliquam odit dicta numquam fugiat possimus officiis?
        </p>
      </div>
      <div>
        <button
          onClick={() => nathi('/day-06/content')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
        >
          Go to next page
        </button>
      </div>
    </div>
  )
}

export default Home
