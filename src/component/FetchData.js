import React, { useEffect, useState } from 'react'
import axios from 'axios'

const FetchData = () => {
    const [data,setdata] = useState([])

    useEffect(() => {
        async function fetcher() {
            try{
                const response = await axios.get("https://dummyjson.com/quotes");
                const result = response.data
                setdata(result.quotes.splice(0,10))
            }catch(err){
                console.error(err.message)
            }
            
        }
         fetcher()
    },[]);

  
    
  return (
    <div>
        {data.map((item)=>{
           return <h1 key={item.id}> {item.id}. {item.quote}</h1>
        })}

    
    </div>
  )
}

export default FetchData