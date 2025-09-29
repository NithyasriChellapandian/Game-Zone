import React, { useState } from 'react'

const Register = () => {
    const [email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const [emailerror,setEmailerror]=useState("");
    const[passworderror,setPassworderror]=useState("");
    const[message,setMessage]=useState("");
    const emailcheck=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;


    const handleS=(e)=>{
        e.preventDefault();
        setMessage("");
        setEmailerror("");
        setPassworderror("");


        if(!email && !password){
            setMessage("Form is Empty...");

        }else if(!emailcheck.test(email)){
            setEmailerror("Email must be invalid");
        }else if(password.length<=6){ 
            setPassworderror("Must be 6 character");
        }else{
             alert(`Register Sucessfully:${email} and ${password}`);
        }
    }
  return (
    <div>
        <center>
        <h1>Register Form</h1>
    <form onSubmit={handleS}>
        <label>Email:</label>
        {emailerror && <p style={{color:"blue"}}>{emailerror}</p>}
        <input type="text" placeholder="Enter the Name" value={email}
        onChange={(e)=>setEmail(e.target.value)}/>
        <label>password:</label>
        {passworderror && <p style={{color:"red"}}>{passworderror}</p>}
        <input type="text" placeholder="Enter the password" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>
        {message && <p style={{color:"blue"}}>{message}</p>}
        <button type="submit">Submit</button>
    </form>
    </center>
    </div>
  )
}

export default Register