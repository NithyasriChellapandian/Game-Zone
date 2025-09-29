import React, { useState } from 'react'

const Task1 = () => {
    const[amount,setAmount]=useState("");
    const[store,setStore]=useState([]);
    const[edit,setEdit]=useState(null);
    const[total,setTotal]=useState(null);
    const handleS=(e)=>{
        e.preventDefault();
       if(edit!==null){
            setStore(store.map((item)=>((item===edit)?amount:item)));
         }else{
            setStore([...store,amount,total]);
         }
         setAmount("");

    }
    const Delete=(value)=>{
      setStore([store.filter((item)=>item!==value)]);
    }
    const Update=(value)=>{ 
         setAmount(value);
         setEdit(value);
    }
    const handleTotal=()=>{
        setStore([...store,amount]);
        setTotal()

    }
  return (
    <>
    <div>
        
        <form onSubmit={handleS}>
            <label><b>VALUE:</b></label>
            <input type="text" placeholder="Enter the Value" value={amount} 
            onChange={(e)=>setAmount(e.target.value)}/><br></br>
            <br></br>
            <br></br>
            <button type="submit">Add</button>
        </form>
    </div>
    <div>
          <ol>
            {
                store.map((value,index)=>(
                    <ol key={index}>{value}
                    <button onClick={()=>Update(value)}>Update</button>
                    <button onClick={()=>Delete(value)}>Delete</button> </ol>
                    
                ))
            }
          </ol>
          <br></br>
          <h3>TOTAL: {store.reduce((sum, num) => sum + Number(num), 0)}</h3>
    </div>
    </>

  )
}

export default Task1