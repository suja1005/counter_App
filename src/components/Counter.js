import React ,{useState}from 'react'

function Counter() {
    //syntax for state 
const[count, setCount]= useState(0);
    // Increment Function
// const increment =() =>{
//     setCount(count + 1);
// }
//  const decrement =() =>{
//     if (count>0){
//         setCount(count - 1);
//      }
//  }
  return (
    <div style={{display: 'flex'}}>
      
      <button onClick={()=> setCount(count + 1)} style={{borderRadius:'10px',display:'flex'}}>+</button> 
      <form>
        <input style={{width:'30px',display:'flex'}} type='number' value={count}/>
      </form>
      <button onClick={() =>{if (count>0){setCount(count - 1);}}} style={{borderRadius:'10px'}}>-</button>
    </div>
  )
}

export default Counter
