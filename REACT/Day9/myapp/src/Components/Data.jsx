
import React, { useState } from 'react'

const Data = () => {

    const [data, setData] = useState({ userName: "",userAge: "",userEmail: "" });
    const [input, setinput] = useState([]);
    const [edit,setEdit]=useState(null)

    const handletext = (e) => {
        setData({ ...data,[e.target.name]: e.target.value});
    };


    const handleclick = (e) => {
        e.preventDefault();
        const copy = {...data};
        setinput((p)=>[...p,copy]);
        setData({ userName:"",userAge:"",userEmail:""});
        alert("Data added successfully")
    };
    const handleEdit=(e,i)=>{     
        setData(e)  
        setEdit(i)           
    }
    const handleUpdate=()=>{
        setinput((p)=>[...p].map((e,i)=>i==edit?data:e))
        setData({ userName:"",userAge:"",userEmail:""});
        setEdit(null)
    }
    const handleDelete=(index)=>{
        setinput((p)=>[...p].filter((e,i)=>i!==index))
       
    }

 return (<>
     <div>
         <form onSubmit={handleclick}>
          <input type="text"onChange={handletext}  value={data.userName} name="userName" placeholder="Enter the Name" />
          <input type="text" onChange={handletext}  value={data.userAge} name="userAge" placeholder="Enter the Age"/>
          <input type="email" onChange={handletext} value={data.userEmail} name="userEmail" placeholder="Enter the Email"/>
          {edit==null?<input type="submit" value="Adding"/>:<button onClick={handleUpdate}>Update</button>}
          </form>
    </div>
          {input.map((e, i) => (
                    <div key={i}>
                        <h2>{e.userName}</h2>
                        <h2>{e.userAge}</h2>
                        <h2>{e.userEmail}</h2>
                        <button onClick={()=>{handleEdit(e,i)}}>Edit</button>
                        <button onClick={()=>{handleDelete(i)}}>Delete</button>
                    </div>
                ))}
        
        </>
    )
}

export default Data
