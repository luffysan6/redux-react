import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { useContext } from 'react'
// import { counterContext } from './store/store.js';
import { increment,decrement,addbyvalue } from './Slice/Counterslice';

const Counter = () => {
    // let counterState = useContext(counterContext);
    let counter = useSelector((state)=>state.counter.value);
    let dispatch = useDispatch();
    let [data,setdata] = useState(0);
    // console.log(counterState);
  return (
    <div>
      <h1>Counter Value : {counter}</h1>
    <input type="text" placeholder='ENTER NUMBER VALUE' value={data} onChange={(e) => setdata(Number(e.target.value))} />
      <button onClick={() => dispatch(increment())}>INCREASE</button>
      <button onClick={() => dispatch(decrement())}>DECREASE</button>
      <button onClick={() => dispatch(addbyvalue({payload: {value: data,text:"Hello World"}}))}>ADD VALUE</button>
    </div>
  )
}

export default Counter