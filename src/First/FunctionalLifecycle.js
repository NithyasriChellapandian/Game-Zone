import React, { useEffect } from 'react'
import { useState } from 'react';
const FunctionalLifecycle = () => {
    const[state,setState]=useState(0);
    useEffect(() => {
       console.log("Intialized Successfull");
    }, [])
    useEffect(() => {
        if(state!==0){
        console.log("Value is updated",state);
        }
    }, [state])
    useEffect(() => {
    
      return () => {
        console.log("element is removed");
      }
    }, [])

    
    const handleIncrement=()=>{
        setState(state+1);
    }
    const handleDecrement=()=>{
        setState(state-1);
    }
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  )
}

export default FunctionalLifecycle
