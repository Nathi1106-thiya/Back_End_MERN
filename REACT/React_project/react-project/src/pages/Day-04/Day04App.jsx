import { Routes, Route } from 'react-router-dom'
import Navbar from '../../components/Day-04/Navbar'
import About from './About'
import Contact from './Contact'
import Home from './Home'
import Student from './Student'

function Day04App() {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route index element={<Home />} />
          <Route path="student" element={<Student />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Routes>
      </div>
    </>
  )
}

export default Day04App
