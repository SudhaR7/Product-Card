import React, { useState } from 'react'
import Product from './Product'

const Shop = () => {
    let [product,setProduct]=useState({name:'Samsung',price:10000})
  return (
    <div>
        <h2>My Product Page</h2>
        <Product products={product}/>
    </div>
  )
}

export default Shop