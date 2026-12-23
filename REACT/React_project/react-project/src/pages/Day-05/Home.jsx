import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="bg-amber-200 p-10">
      <h1>This is home page</h1>
      <button
        className="bg-blue-400 p-2 my-2 rounded"
        onClick={() => navigate('/day-05/about')}
      >
        Go to About
      </button>
    </div>
  )
}

export default Home
