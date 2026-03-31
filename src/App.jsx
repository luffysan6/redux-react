import { useState } from 'react'

// import './App.css'
import WIndow from './WIndow'

function App() {
  let [count, setCount] = useState(0)

  function counter(){

   let cnt = count++;
    setCount(cnt);
  }

  return (
    <>
     <WIndow title={"Hello from Parent"}/>

     <h1>{count}</h1>

     <button onClick={counter}>counter</button>
    </>
  )
}

export default App
