import React,{useReducer} from 'react'

const reducer=(days,action)=>{
    switch(action.type){
        case "Monday":
        return "Monday";
        case "Tuesday":
        return "Tuesday";
        case "Wednesday":
        return "Wednesday";
        case "Thursday":
        return "Thursday";
        case "Friday":
        return "Friday";
        default :
         return "";
        
    }
}
const Reduce = () => {
    const [days,dispatch]=useReducer(reducer,0);

  return (
    <div>
        <h1>{days}</h1>
      <button onClick={()=>dispatch({type:"Monday"})}>Monday</button>
      <button onClick={()=>dispatch({type:"Tuesday"})}>Tuesday</button>
      <button onClick={()=>dispatch({type:"Wednesday"})}>Wednesday</button>
      <button onClick={()=>dispatch({type:"Thursday"})}>Thursday</button>
      <button onClick={()=>dispatch({type:"Friday"})}>Friday</button>

    </div>
  )
}

export default Reduce
