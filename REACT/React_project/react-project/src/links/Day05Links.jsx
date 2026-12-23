import React from 'react'
import { Link } from 'react-router-dom'

const Day05Links = () => (
  <div className="flex gap-10 mx-10">
    <Link to="/day-05">Home</Link>
    <Link to="/day-05/about">About</Link>
  </div>
)

export default Day05Links
