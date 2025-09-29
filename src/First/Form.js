import React,{useState} from 'react'

const Form = () => {
    const[user,setUser]=useState("");
const handlesubmit=(e)=>{
    e.preventDefault();
    if(!user){
    console.log("UserName is Required");
    }
    else{
        console.log(user)
    }
} 
 return (
    <form onsubmit={handlesubmit}>

    <div>
    <label for="Username">Username</label>
      <input type='text' placeholder='Enter the Name:' value={user}
      onChange={(e)=>setUser(e.target.value)}/>
      <button type="Submit">Submit</button>
    </div>
 </form>
  )
}

export default Form
