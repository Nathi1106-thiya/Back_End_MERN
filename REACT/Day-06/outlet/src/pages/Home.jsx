import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const nathi=useNavigate()
  // const handleClick=()=>{

  //   nathi(1)
  // }
  return (
   <>
   
   <div>
    <div>
      <h1>This is home</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eligendi minima praesentium impedit earum dolor voluptatum accusantium cum rem. Quaerat esse commodi tenetur 
        quibusdam aliquam odit dicta numquam fugiat possimus officiis?</p>
    </div>
    <div>
      <button onClick={()=>nathi("/content")}>Go to next page</button>
    </div>

   </div>
   
   </>
  )
}

export default Home
