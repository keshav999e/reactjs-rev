import React, { useState } from 'react'
import Product from './product'

function App() {
  var [a,b] = useState(-1)
  return (
    <div className='w-full h-screen bg-zinc-800 text-white p-5'>
      <h1>{a+1}</h1>
    
    <button onClick={() => b(a + 1)} className='bg-blue-500 px-4 py-2 rounded-md text-xs'>Click</button>
    <Product/>
    </div>
    
  )
}

export default App


