import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
     <div className="flex justify-between items-center bg-indigo-700 text-white px-8 py-4 shadow-lg">

            <div>
                <h1 className="text-2xl font-bold">
                    Student Portal
                </h1>
            </div>

            <div className="flex gap-8 items-center">
                <Link to="/" className="hover:text-yellow-300 font-medium">Home</Link>

                <Link to="/content" className="hover:text-yellow-300 font-medium">Content</Link>

                <Link to="/login" className="bg-white text-indigo-700 px-5 py-2 rounded-lg hover:bg-indigo-100 font-semibold">
                    Login
                </Link>
            </div>

        </div>
    
    
    
    </>
  )
}

export default Navbar