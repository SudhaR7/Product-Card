import React from 'react'
import Shop from './Shop'

// import { UserContext } from '../App'
const Content = () => {
  return (
    <div>
        {/* <UserContext.Consumer>
          {
           ({user})=>{
            return(
              <h1>{JSON.stringify({user})}</h1>
            )
           }
          }
        </UserContext.Consumer> */}
        <Shop/>
    </div>
  )
}

export default Content