import React, { useContext,useEffect } from 'react'
import { Shopcontext } from '../context/ShoppingCartContext.tsx'
import Product from './Product.tsx'
const MyCart = () => {
    useEffect(() => {
 for (const [key, value] of Object.entries(cartitems)) {
  console.log(key, value);
}

    }, [])
    
const {addtocart,minusfromcart,cartitems}=useContext(Shopcontext)

  return (
    <div>
    {Object.entries(cartitems

    ).map(([key,value])=>{
return(
  <div>
  <Product productname={key}></Product>
  <button onClick={()=>addtocart(key)}>+</button> 
  <input value={cartitems[key]}/>
  <button onClick={()=>minusfromcart(key)}>-</button>
 <button>Checkout</button>
 </div>
)
    })
      
    }
    
    </div>
  )
}

export default MyCart