import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Arr from '../pages/Arr'
import Obj from '../pages/Obj'
import ArrofObj from '../pages/ArrofObj'
import Navbar from '../pages/Navbar'
import Home  from '../pages/Home'

const Routers = () => {
  return (
    <>
    <Navbar/>

    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/arr' element={<Arr/>}/>
        <Route path='/obj' element={<Obj/>}/>
        <Route path='/arrobj' element={<ArrofObj/>}/>
    </Routes>
    </>
  )
}

export default Routers
