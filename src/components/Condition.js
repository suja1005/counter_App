import React, { useState } from 'react'

function Condition() {
    const [num,setnum]=useState(0);
  return (
    <div>
        <h1>Number: {num}</h1>
        <h2>{num%2===0 ? 'Even Number' : 'Odd Number'}</h2>
       <button onClick={() =>setnum(num+1)}>Increment</button>
       <button onClick={() => {if(num>0){setnum(num-1)}}}>Decrement</button>
    </div>
  )
}

export default Condition
