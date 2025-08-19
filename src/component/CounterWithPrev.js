import { useState } from "react"


const CounterWithPrev = () => {
    const [count,setCount] = useState(0)

    const inc5 = ()=>{
        for(let i = 1 ; i<=5; i++){

           setCount(prev => prev +1)
        }
    }
  return (
    <div>
        count: {count}  <br />
        <button onClick={()=> setCount(prev => prev +1)}>Incriment</button>
        <button onClick={()=> setCount(prev => prev -1)}>Decriment</button>
        <button onClick={inc5}>Incriment 5</button>
        <button onClick={()=> setCount(0)}>Reset</button>

    </div>
  )
}

export default CounterWithPrev