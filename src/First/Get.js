import React from 'react'
import axios from 'axios'; 
import { useState } from 'react';
const Api = () => {
    const[name,setName]=useState([]);
    const handleGet=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users").then((result)=>{
            setName(...name,result.data);
            //console.log(result.data[1].name);
        }).catch((error)=>{
            console.log(error);
        })
    }
    
  return (
    <div>
      <button onClick={handleGet}>Get</button>
      <ol>
        {name.map((data)=>(
            <li key={data.id}>{data.name} {" "}
            {data.email}</li>
        ))}
      </ol>
    </div>
  )
}

export default Api

