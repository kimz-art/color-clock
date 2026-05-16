import { useState, useEffect } from "react";
import { format } from "date-fns";
import './App.css'

function App(){
  const [currentTime, setCurrentTime]=useState(new Date())

  useEffect(function(){
    setInterval(function(){
      setCurrentTime(new Date())
    }, 1000)
  }, [])

  return(
    <>
    <h1>Current date and time</h1>
    <p>{format(currentTime, 'hh:mm:ss aa')}</p>
    <p>{format(currentTime, 'EEEE, MMMM do yyyy')}</p>
    </>
  )
}
export default App
