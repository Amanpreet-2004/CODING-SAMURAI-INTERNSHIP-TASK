import React,{useState} from "react";
import '../App.css';

function Counter() {

    const[count,setCount]=useState(0);

    const increment=()=>{
        setCount(prev => prev + 1);
    }

    const decrement=()=>{
        setCount(prev => prev - 1);
    }
    const reset=()=>{
        setCount(0);
    }


    return(
        <div className="counter-app">
          <h1>TASK 1: COUNTER APP</h1>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
             <button onClick={reset}> Reset</button>

        </div>
        
    )
}
export default Counter;

