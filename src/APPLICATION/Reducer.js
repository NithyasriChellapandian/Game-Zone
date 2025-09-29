import React,{useReducer} from 'react'

const Reducer = () => {
    const [state,dispatch]=useReducer(Reducer,0)
  return (
    <div>
      <button onClick="">Increment</button>
      <button onClick="">Decrement</button>       
  </div>
  )
}

export default Reducer
