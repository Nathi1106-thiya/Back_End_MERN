import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

    const handleclick=()=>{
        nav("/Register")
        // or (1) go to next page
    }

    const nav = useNavigate()
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

    <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-2xl font-bold text-center text-indigo-700 mb-6">
            Student Details
        </h1>

        <div className="flex flex-col gap-4">

            <input
                type="text"
                placeholder="Enter the name"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
                type="text"
                placeholder="Enter the UID"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <input
                type="email"
                placeholder="Enter the email"
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button className="bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition" onClick={handleclick}>
                Submit
            </button>

        </div>

    </div>

</div>
  )
}

export default Login