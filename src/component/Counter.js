import React from 'react'
import { useState } from 'react'


const Counter = () => {
    const [count,setCount] = useState(0)
  
    
        function inc() 
        {
            return setCount(count+1)
            
        }

        function dec() 
        {
            return setCount(count-1)
            
        }
     return (
        <div>
            <h1>{count}</h1>
        <button onClick={inc} style={{margin:10,}}>Increase</button>
        <button onClick={dec}>Decrease</button>
    </div>
  )
}

export default Counter