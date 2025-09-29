//import React from 'react'
import useInput from './UseInput.js'
const Form1 = () => {
  const user=useInput("");
const pass=useInput("");

      const handlesubmit=()=>{
  console.log("Register Successfully");
}      
  return (
    <form onSubmit={handlesubmit}>
    <div>

    <label>UserName:</label> 
    <input type='text'placeholder='Enter the name' value={user.data}
    onChange={user.handleChange}/>
    <label>Password:</label>
        <input type='text'placeholder='Enter the Password' value={pass.data} onChange={pass.handleChange} />
        <button type="submit">submit</button>
        <button on onClick={()=>{user.Reset();pass.Reset()}}>Reset</button>
            </div>

</form>
  )
}

export default Form1
