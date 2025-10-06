import React, { useContext } from 'react'
import ProductDetails from './ProductDetails';
import { UserContext } from '../App';

const Product = ({products}) => {
//   console.log(props);
//   let {products}=props
  console.log(products);
  
//  let {user:{uname}}= useContext(UserContext)
  return (
    <div>
        <section>
            <h4>Name    :{products.name}</h4>
            <h4>Price   :{products.price}</h4>
            {/* <h3>{uname.slice(0,1)}</h3> */}
        </section>
        <ProductDetails 
        prodName={products.name}
        prodPrice={products.price}
        />
    </div>
  )
}

export default Product