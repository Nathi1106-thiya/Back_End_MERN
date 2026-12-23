import React from 'react'
import Box from '../../components/Day-02/Box'
import Product from './Product'
import Navbar from '../../components/Day-02/Navbar'
import Contain from '../../components/Day-02/Contain'
import Home from './Home'

const Day02App = () => {
  return (
    <>
      <Navbar />
      <Box>
        <Product title={' ' + 'Fruits'} />
      </Box>
      <Contain Paithiyam={'Nathi'} Name={'Nathiya'} />
      <Home />
    </>
  )
}

export default Day02App
