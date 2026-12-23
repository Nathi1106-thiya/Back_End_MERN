import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Arr from '../../pages/Day-08/Arr'
import Obj from '../../pages/Day-08/Obj'
import ArrofObj from '../../pages/Day-08/ArrofObj'
import Navbar from '../../pages/Day-08/Navbar'
import Home from '../../pages/Day-08/Home'

const Routers = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route index element={<Home />} />
        <Route path="arr" element={<Arr />} />
        <Route path="obj" element={<Obj />} />
        <Route path="arrobj" element={<ArrofObj />} />
      </Routes>
    </>
  )
}

export default Routers
