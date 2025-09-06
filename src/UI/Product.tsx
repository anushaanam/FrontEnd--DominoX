import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router";
import "../index"; // 👈 add this
import { Shopcontext } from "../context/ShoppingCartContext.tsx";
import MyCart from "./MyCart.tsx";

const Product = (props) => {
    const [first, setfirst] = useState({}); // safer
      useEffect(() => {
        axios
          .get("http://127.0.0.1:8082/getspecific/", {
            params: {
              prodname: props.productname,
            },
          })
          .then((response) => {
           
            setfirst(response.data);
            
          });
      }, []);
         
      
    useEffect(() => {
    console.log(first,"first")
      }, [first]);
  return (
     <div className="card">
     
      <h1 className="card-title">{first?.name}</h1>
      <p className="card-price"> <b>${first?.price}</b></p>
      <p className="card-price">{first?.description}</p>
      <img src={first?.url}>
      </img>
   
    </div>
  )
}

export default Product
