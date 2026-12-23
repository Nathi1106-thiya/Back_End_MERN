import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../../pages/Day-06/Home'
import Content from '../../pages/Day-06/Content'
import Login from '../../pages/Day-06/Login'
import Mainroutert from './Mainroutert'
import Register from '../../pages/Day-06/Register'

const Routers = () => {
  return (
    <Routes>
      <Route element={<Mainroutert />}>
        <Route index element={<Home />} />
        <Route path="content" element={<Content />} />
      </Route>

      <Route path="login" element={<Login />} />
      <Route path="Register" element={<Register />} />
    </Routes>
  )
}

export default Routers
