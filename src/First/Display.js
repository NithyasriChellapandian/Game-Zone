import React, { useContext } from 'react'
import CounterContext from './CounterContext';

const Display = () => {

    const {count}=useContext(CounterContext);

  return (
    <div>
      <h1>Display data</h1>
      <h1>{count}</h1>
    </div>
  )
}

export default Display
