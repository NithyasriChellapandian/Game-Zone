import React,{useState} from 'react'


const Count = () => {
const [user,setUser]=useState("");
const[error,setError]=useState("");
const handlesubmit=(e)=>{
    e.preventDefault();
    if(!user){
    console.log("UserName is Required");
    }
    else{
      setError("");
        console.log(user)
    }
} 
return(
    <form onSubmit={handlesubmit}>
    <div>
      <label>username:</label>
        <input type="text" placeholder='Enter the Name'/>
        <input types="text" placeholder='Enter your Password'/>
    </div>
    </form>
  )
}

export default Count
