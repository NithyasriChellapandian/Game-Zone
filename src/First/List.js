import React from 'react'

const List = () => {
     const fruits=["Orange","Apple","Mango"];
    
  return (
    <div>
     <ol>
        {
                 fruits.map((value,index)=>(
                  <li key={index}>{value}</li>
                 ))

        }
     </ol>
    </div>
  )
}

export default List
