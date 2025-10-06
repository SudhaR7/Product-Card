import { createContext, useState } from 'react';
import './App.css';
import Content from './components/Content';
// import Render from './components/Render';
export let UserContext=createContext()
function App() {
  let [user,setUser]=useState({uname:'Sudha',email:'sudha@gmail.com'})
  
  let UserContext=createContext()
  console.log(UserContext);
  
  return (
    <UserContext.Provider value={{user}}>
      <div className="App">
      <Content/>
      </div>
    </UserContext.Provider>
    
  );
}

export default App;
