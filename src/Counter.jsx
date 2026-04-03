import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { useContext } from 'react'
// import { counterContext } from './store/store.js';
import { increment,decrement,addbyvalue } from './Slice/Counterslice';
import { adddata } from './Slice/TodoSlice';
import { useNavigate } from 'react-router';

const Counter = () => {
    // let counterState = useContext(counterContext);
    let counter = useSelector((state)=>state.counter.value);
    let dispatch = useDispatch();
    let navigate = useNavigate();
    let [data,setdata] = useState(0);
    // console.log(counterState);

     async function callapi(){
      let res = await fetch("https://jsonplaceholder.typicode.com/todos");
      let data = await res.json();
      console.log(data);
      dispatch(adddata(data));
     }

  return (
    <div>
      <h1>Counter Value : {counter}</h1>
    <input type="text" placeholder='ENTER NUMBER VALUE' value={data} onChange={(e) => setdata(Number(e.target.value))} />
      <button onClick={() => dispatch(increment())}>INCREASE</button>
      <button onClick={() => dispatch(decrement())}>DECREASE</button>
      <button onClick={() => dispatch(addbyvalue({value: data,text:"Hello World"}))}>ADD VALUE</button>


      <button onClick={callapi}>Call APi</button>

      <button onClick={() => navigate('/todo')}>Navigate to Todo</button>
    </div>
  )
}

export default Counter