import React, { useState } from 'react'
import Stateuse from './component/Stateuse'
import Btnwork from './component/Btnwork'

const App = () => {
//  const [iaActive,setisActive] = useState(false)

// const handleClick = ()=>{

//   setisActive((p)=>!p)
// }

  return (
   
    <>
    <Btnwork/>
     <Stateuse/>
    {/* {iaActive?<Stateuse/>:"Enkita onnum ella"}
    <button onClick={handleClick}>{iaActive?"Hide":"SHow"}</button> */}
    </>
  )
}

export default App
