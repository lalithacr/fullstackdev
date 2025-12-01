import React, { useState } from 'react'

const Counter = () => {
    const [data,setData]=useState(0);
    console.log(data)
    const HandleIncrement = () =>{
        setData(data+1);
    }    
    const HandleDecrement = () =>{
        setData(data-1);
    }    
        

    
  return (
    <div>
        <h1>count:{data}</h1> 
        <button onClick={HandleIncrement}>Increment</button>
        <button onClick={HandleDecrement}>Decrement</button>
      
    </div>
  )
}

export default Counter
