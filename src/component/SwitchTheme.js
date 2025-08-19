import React, { useState } from 'react'

const SwitchTheme = () => {
    const [darkMOde,setDarkMode] = useState(false)

    const toggle = () => {
        setDarkMode(!darkMOde)

    }
  return (
    <div 
    style={{backgroundColor: darkMOde ? "#0e0b1aff" : "#ffffff",
        color: darkMOde ? "#ffffff": "#0e0b1aff" ,
        display: 'flex',
        justifyContent: 'center',
        height: '100vh'
    }}
    >
        <h1 style={{margin:'20px'}}>You can switch theme here</h1>
        <button onClick={toggle} style={{height: '50px', margin:'20px',borderRadius: '10px'}}>Switch Theme 🌗</button>

    </div>
  )
}

export default SwitchTheme