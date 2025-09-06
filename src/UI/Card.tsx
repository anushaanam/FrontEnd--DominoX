import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router";
import "../index"; // 👈 add this
import { Shopcontext } from "../context/ShoppingCartContext.tsx";
import MyCart from "./MyCart.tsx";
import Product from "./Product.tsx";


const Card = () => {
  const param = useParams();
  
 const {addtocart}=useContext(Shopcontext)
 const[productname,setproductname]=useState()
 
  return (
    <div>
     <Link to="/mycart">🛒</Link> 
    <Product productname={param.cardid}/>
      <button onClick={()=>addtocart(param.cardid)} > Add to Cart
      </button>
   
    </div>
  );
};

export default Card;
