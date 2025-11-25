import React from 'react'
import { useState } from 'react'
import './App.css'

const App = () => {
const [count,setcount]= useState(0)
  return (
    <div className='container'>
      <h2>Counter</h2>
      <h1>{count}</h1>
      <button className='increment' onClick={() => setcount(count + 1)}>Increment</button>
      <button className='decrement' onClick={() => setcount(count - 1)}>Decrement</button>
      <button className='reset' onClick={() => setcount(0)}>Reset</button>
    </div>
  )
}

export default App