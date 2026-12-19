import React from 'react'
import Navbar from '../component/Navbar'
import { Route, Router, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Content from '../pages/Content'
import Login from '../pages/Login'
import Mainroutert from '../mainrouter/Mainroutert'
import Register from '../pages/Register'

const Routers = () => {
  return (
    <>
    

    <Routes>

    <Route element={<Mainroutert/>}>
    
     <Route path='/' element={<Home/>}/>
     <Route path='/content' element={<Content/>}/>
    </Route>

       
  
        <Route path='/login' element={<Login/>}/>
        <Route path='/Register' element={<Register/>}/>
    </Routes>
    
    </>
  )
}

export default Routers
