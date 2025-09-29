import React from 'react'
import CounterContext from './CounterContext'
import { useContext } from 'react'
const Increment = () => {
    const{handleIncrement} = useContext(CounterContext);
  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}

export default Increment
