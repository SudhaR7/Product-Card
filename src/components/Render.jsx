import React, { useState } from 'react'

const Render = () => {
  let [count,setCount]=useState(0)
  const [data,setData]=useState("Error")
// let msg;
// let remain=10-count
  function handleIncrease(){
    setCount((prevCount)=>{
        return(prevCount+1)
    })
  }
//   if(count<10){
//     msg=(
//         <div>
//             <h3>You clicked {count} times</h3>
//             <p>Still {remain} more times to reach 10% discount</p>
//         </div>
//     )
//   }
//   else if(count===10){
//     msg=(
//         <div>
//             <h3>You clicked {count} times</h3>
//             <p>You unlocked 10% discount</p>
//         </div>
//     )
//   }
//   else if(count<20){
//     msg=(
//         <div>
//             <h3>You clicked {count} times</h3>
//             <p>Keep click to get 20% Discount</p>
//         </div>
//     )
//   }
//   else{
//     msg=(
//         <div>
//             <h3>You clicked {count} times</h3>
//             <p>Well Done, You get top rewards🎉🎉🎉</p>
//         </div>
//     )
//   }
  let displayComp=()=>{
    switch(data){
        case "Loading":return<Loading/>
        break;
        case "Success":return<Success/>
        break;
        case "Error":return<Error/>
        break;

    }
  }
  return (
    <div>
        <h1>Click to Unlock Rewards 🎁🎁🎁-{count}</h1>
        <button onClick={handleIncrease}>Increase</button>
        {/* {msg} */}
        {
            displayComp()
        } 
        
        {/* {(count>=10)?
        (<p>You unlocked a 10% Discount</p>):
        (<p>Click 10 Times to Unlock Reward</p>)}
        {
            count>=20 && <p>You're Master in Program</p>
        }  */}
    </div>
  )
}

export default Render;
function Loading(){
    return(
        <h3>Loading....</h3>
    )
}
function Success(){
    return(
        <h3>Success....❤️</h3>
    )
}
function Error(){
    return(
        <h3>Error....😭</h3>
    )
        
}