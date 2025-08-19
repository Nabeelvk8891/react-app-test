import React, { useEffect, useState } from 'react'

const CounterUseEffect = () => {

    const [count,setCounter] = useState(0);

    useEffect(()=>{
        document.title = `You clciked ${count} times`
    })

  return (
    <div>
        <button onClick={() => setCounter(count+1)}>click {count} times</button>
        
    </div>
  )
}

export default CounterUseEffect