import { useContext, useState } from 'react'
import './App.css'
import Parent from './Component/Parent'
import { createContext } from 'react';
export const datacontext=createContext();
export const csscontext=createContext();
function App() {
  const[data,setdata]=useState({name:"ayushi",age:21,profession:"mern-stack developer"})
  const[css,setcss]=useState({background:"lightpink",color:"black",fontSize:"20px"});
  
  const css2={css,setcss};

  return (
    <>
    <datacontext.Provider value={data}>
      <csscontext.Provider value={css2}>
        <Parent/>
      </csscontext.Provider>
    </datacontext.Provider>
    
    
      
    </>
  )
}

export default App
