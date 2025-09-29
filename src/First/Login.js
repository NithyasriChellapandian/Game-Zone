import React, { useState } from 'react'

const Login = () => {
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[message,setMessage]=useState("");
    

    const handleS=(e)=>{
        e.preventDefault();
        setMessage("Loading....");
        
        if(email==="nithi@gmail.com" && password==="1234566"){
            setTimeout(()=>{
               setMessage("Login Successfull");
            },3000);   
        }
        else{
             setTimeout(()=>{
                setMessage("Login Failed");
             },3000);
        }
    }
  return (
    <div>
        <center>
        <h1>Login Form</h1>
    <form onSubmit={handleS}>
        <label>Email:</label>
        
        <input type="text" placeholder="Enter the Name" value={email}
        onChange={(e)=>setEmail(e.target.value)}/>
        <label>password:</label>
        
        <input type="text" placeholder="Enter the password" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>
        {message && <p style={{color:"blue"}}>{message}</p>}
        <button type="submit">Submit</button>
    </form>
    </center>
    </div>
  )
}

export default Login