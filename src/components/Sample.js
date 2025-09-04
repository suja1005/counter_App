import React, { useState } from 'react'
import myimage from '../images/cup.png';
function Sample() {
    const[count, setCount]= useState(0); 
  return (
<div className='container'>
    <div style={{backgroundColor:'#EDEDED'}}>
      <div className="container mt-5">
        <div className="row">
            <div className="col-md-4">
                <img src={myimage} className="img-fluid" style={{width:'300px',margin:'40px'}} alt='cup'/>
            </div>
            <div className="col-md-8">
                <h5 style={{fontFamily:  'Times New Roman',fontWeight:'bold'}}>Aura</h5>
                <p style={{color:'grey'}}>White & Red 6 Pieces Ceramic Glossy Mugs 200 ml</p>
                <div style={{border:'1px solid black',width:'150px'}}>&nbsp; &nbsp;<span style={{fontWeight:'bold'}}>4.4</span>  |  22 Ratings</div>
                <hr/>
                <h5 style={{fontWeight:'bold'}}>₹519 <span style={{color:'grey',fontWeight:'normal'}}>MRP <del>₹1060</del></span> <span style={{color:'#DB7735'}}>(51% OFF)</span></h5>
                <h5 style={{color:'green',fontSize:'small',fontWeight:'bold'}}>inclusive of all taxes</h5>
                <p style={{fontWeight:'bold'}}>SELECT QUANTITY</p>
                <div style={{display: 'flex'}}>
                    <button onClick={()=> setCount(count + 1)} style={{borderRadius:'20px',width:'30px',height:'30px'}}>+</button> &nbsp; &nbsp;
                    <form>
                        <input style={{width:'40px', height:'30px',display:'flex'}} type='number' value={count} onChange={(e) => setCount(Number(e.target.value))}/>
                        </form> &nbsp; &nbsp;
                        <button onClick={() =>{if (count>0){setCount(count - 1);}}} style={{borderRadius:'20px',width:'30px',height:'30px'}}>-</button>
                </div> &nbsp; &nbsp;
                <div style={{display:'flex'}}>
                    <button style={{width:'250px',height:'50px',borderRadius:'10px',backgroundColor:'#DB35BA',color:'white',fontWeight:'bold'}}>Add To Cart</button> &nbsp; &nbsp; 
                    <button style={{width:'250px',height:'50px',borderRadius:'10px',backgroundColor:'#DB35BA',color:'white',fontWeight:'bold'}}>WishList</button> 
                </div>
            </div>
            
        </div>
    </div>
    </div>
</div>
  )
}

export default Sample
