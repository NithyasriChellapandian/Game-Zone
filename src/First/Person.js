import React from 'react'
import Countercontext from './CounterContext'
import { useContext } from 'react'

const Person = () => {
    const {personname}=useContext(Countercontext);
  return (
    <div>
      <h2>{personname}</h2>
    </div>
  )
}

export default Person
