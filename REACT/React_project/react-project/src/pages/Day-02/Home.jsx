import React from 'react'
import About from './About'

const Home = () => {
    let name={Name:"Nathi",Age:20,Course:"FS"}
  return (
    <About newOne={name}/>
  )
}

export default Home