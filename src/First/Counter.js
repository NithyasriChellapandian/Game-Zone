import React, { useState,useEffect } from 'react'

const Counter = () => {
    const [count,setCount]=useState(0);
     useEffect(()=>{
  console.log("Initialized Successfull");

     },)
      useEffect(() =>{
        if(count<0){
      console.log("value Updated Successfully",count);
    }
},[count])

    useEffect(()=>{
        return()=> {
console.log("Removed  Successfully");
        }
    },[])
    
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
    </div>
  )
}

export default Counter
