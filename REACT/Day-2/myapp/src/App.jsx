import React from 'react'
import Box from './Components/Box'
import Product from './Pages/Product'
import Navbar from './Components/Navbar'
import Contain from './Components/Contain'
import Home from './Pages/Home'

const App = () => {
  return (
    <>
    <Navbar/>
    <Box>
      
      <Product title={" "+"Fruits"}/>
      
    </Box>



      <Contain Paithiyam={"Nathi"} Name={"Nathiya"}/>
      <Home/>


    </>
  )
}

export default App