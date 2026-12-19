import React, { useState } from 'react'

function Btnwork() {

  const [show, setShow] = useState(false)

  return (
    <div className="p-5">

      <h1>Password</h1>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter Password"
        className="border p-2"
         />

      <button
        onClick={() => setShow(!show)}
        className="bg-blue-500 rounded-2xl text-white p-2 ml-2"
      >
        {show ? "Hide" : "Show"}
      </button>

    </div>
  )
}

export default Btnwork
