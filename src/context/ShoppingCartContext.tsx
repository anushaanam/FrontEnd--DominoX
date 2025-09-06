 import React, { createContext, useState } from 'react'
 
 export const Shopcontext = createContext() 
 const ShoppingCartContext = (props) => {
    function defaultcart()
    {
        let cart={}
        for(let i=1;i<20;i++)
        {
cart[i]=0
        }
    }
    const[cartitems,setcartitems]=useState({})
    function addtocart(name)
    {
        setcartitems((prev)=>({...prev,[name]:(prev[name] ||0)      +1}))
    }
     function minusfromcart(name)
    {
        setcartitems((prev)=>({...prev,[name]:prev[name]-1}))
    }
    function gettotalprice()
    { let totalamount=0
      for(let i=1;i<cartitems.length;i++)
      {
        
      }
    }
    const contextValue={cartitems,addtocart,minusfromcart}
    console.log(cartitems)
   return (
     <Shopcontext.Provider value={contextValue}>
       {props.children}
     </Shopcontext.Provider>
   )
 }
 
 export default ShoppingCartContext
 