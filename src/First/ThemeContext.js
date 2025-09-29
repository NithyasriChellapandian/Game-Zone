import React from 'react'
import { useContext } from 'react';
import Countercontext from './CounterContext';

const Theme = () => {
    const {theme}=useContext(Countercontext);
    const {setTheme}=useContext(Countercontext);
  return (
    <>
     <style>
        {`
        .dark{
            background-color:black;
      }
      .light{
            background-color:rgb(243, 243, 186)
      }`}
     </style>
    <body className={theme?"dark":"light"}>
      <button onClick={()=>setTheme((!theme))}>{theme?"dark":"light"}</button>
    </body>
    </>
  )
}

export default Theme
