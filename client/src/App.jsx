// import React from "react"
import {useState, useEffect} from 'react'
import Login from "./components/Login"
import Notes from "./components/Notes"

function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(()=>{
    const token = localStorage.getItem("token")
    if(token){
      setIsLoggedIn(true)
    }
  },[])

  return (
    <>
      
      {isLoggedIn ? (<Notes/>) : (<Login onLogin={()=>setIsLoggedIn(true)}/>)}
      
    </>
  )
}

export default App
