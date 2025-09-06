import React, { createContext, useState } from 'react'
import { set } from 'react-hook-form';
export const AlldataContext = createContext()
const Alldata = ({props}) => {
const [globalArray, setGlobalArray] = useState([]);
const val ={globalArray} 
  return (
    <AlldataContext.Provider value = {{globalArray,setGlobalArray}}>
      {props.children}
    </AlldataContext.Provider>
  )
}

export default Alldata
