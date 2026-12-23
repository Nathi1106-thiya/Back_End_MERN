import React from 'react'
import Welcome from '../../components/Day-01/Welcome'
import StudentProfile from '../../components/Day-01/StudentProfile'
import Navbar from '../../components/Day-01/Navbar'
import Footer from '../../components/Day-01/Footer'

const Day01App = () => {
  return (
    <>
      <Welcome />
      <Navbar />
      <StudentProfile />
      <Footer />
    </>
  )
}

export default Day01App
