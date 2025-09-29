import React,{useState} from 'react'

const UseInput = (name="") => {
    const [data,setData]=useState(name);
    const handleChange =(e)=>{
        setData(e.target.value);
    }
    const Reset =()=>{
        setData(name);
    }
    
 return (
   data,
   handleChange,
   Reset
  )
  
}

export default UseInput
