import { useState } from "react"

export default function Counter(){
const [count, setCount]=useState(0)
const addHandle=()=>{
    const addValue=count +1 
    setCount(addValue)
   
}
const addHandle1=()=>{
    const removeValue=count - 1 
    setCount(removeValue)
   
}
const addHandle2=()=>{
    // const clear=count - count 
    // setCount(clear)
    setCount(0)
   
}

    return(
        <div>
<h1> count: {count}</h1>
<button onClick={addHandle}>add</button>
<button onClick={addHandle1}>subtract</button>
<button onClick={addHandle2}>clear</button>
        </div>
    )
}

// managing state useState to see doc on react.dev