import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

const Mainroutert = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default Mainroutert
