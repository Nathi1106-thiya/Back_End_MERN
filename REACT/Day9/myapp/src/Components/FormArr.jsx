// import React, { useState } from 'react'

// const FormArr = () => {
//    const [myData,setMyData]=useState("")
//    const[store,setMystore]=useState([])

 
//    const handleChange=(e)=>{
//      setMyData(e.target.value)
//    }
//    const handleClick=()=>{
 
//      const copy=[...store,myData]
//      setMystore(copy)
 
//      // setMystore((p)=>[...p,myData])
//      setMyData("")
//    }

//    const handleedit=()=>{
//     setMystore((p)=>([...p].map((e,i)=>(e))))
//    }
 
//    return (
//      <>
//      <input onChange={handleChange} type="text" value={myData}/>
//      <button  onClick={handleClick}>Add value</button>
//      <button onClick={handleedit}>Edit</button>
 
//      <ul>
//        {store.map((e,i)=>(
//          <li key={i}>{e}</li>
//        ))}
//      </ul>
     
//      </>
 
//    )
//  } 

// export default FormArr
