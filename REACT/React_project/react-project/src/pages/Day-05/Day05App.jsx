import React from 'react'
import Navbar from '../../components/Day-05/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'

const Day05App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
      </Routes>
    </>
  )
}

export default Day05App
