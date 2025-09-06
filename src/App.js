
import React from "react"
import {useForm,SubmitHandler}from "react-hook-form"
import axios from "axios";
import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
import Home from "./pages/Home.tsx";

import Login from "./pages/Login.tsx";
import { useNavigate } from "react-router-dom";
import Card from "./UI/Card.tsx";
import ShoppingCartContext from "./context/ShoppingCartContext.tsx";
import Alldata from "./context/Alldata.tsx";
import MyCart from "./UI/MyCart.tsx";

function App()
{
 

  return (
  <>

<ShoppingCartContext>
 <Routes>
  <Route path="/" element={<Login/>}/>
    <Route path="/getalldata" element={<Home/>}/>
      <Route path="/displaycard/:cardid" element={<Card/>}/>
       <Route path="/mycart" element={<MyCart/>}/>
     

    </Routes>
</ShoppingCartContext>

  </>
)

}
export default App