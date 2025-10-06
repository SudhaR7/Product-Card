import React, { useContext } from 'react'
import {PropTypes} from 'prop-types'
import { UserContext } from '../App'
const ProductDetails = ({prodName,prodPrice}) => {
    // console.log(props);
  let {user}=useContext(UserContext)
  //console.log(val);
  console.log(user);
  
  return (
    <div>
        <section>
          <article>
            <h3>UserName : {user.uname}</h3>
            <h3>Email    : {user.email}</h3>
          </article>
            <h3>Name   : {prodName}</h3>
            <h3>Price  : {prodPrice}</h3>
        </section>
    </div>
  )
}

export default ProductDetails
ProductDetails.propTypes={
    prodName: PropTypes.string.isRequired,
    prodPrice: PropTypes.number.isRequired
}