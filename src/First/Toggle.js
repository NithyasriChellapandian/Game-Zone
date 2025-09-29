import { useState } from "react";
 import React from 'react'
import FunctionalLifecycle from "./FunctionalLifecycle";
 const Toggle = () => {
     const[state,setState] = useState(false);
   return (
     <div>
         <h1>{state}</h1>
         <button onClick={()=>setState((!state))}>{state?"hide":"show"}</button>
         {state && <FunctionalLifecycle/>}
     </div>
   )
 }

export default Toggle