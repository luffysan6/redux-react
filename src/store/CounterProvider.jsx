 import React,{useState} from "react";
import { counterContext } from "./store.js";


const CounterProvider = ({ children }) => {
     let [counter, setcounter] = useState(100);
     let [state,setstate] = useState("Hello World")
  return (
    <counterContext.Provider value={[counter,state]}>
      {children}
    </counterContext.Provider>

    
  );
};

export  default CounterProvider;