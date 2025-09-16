import { useState } from "react"

export default function Batsman(){
   

    const [runs,setRuns]=useState(0)
    const [sixes,setSixes]=useState(0)
     const addHandler=()=>{
const newRuns=runs +1 
setRuns(newRuns)
    }
     const addHandler1=()=>{
const newRuns1=runs +6 
const total=sixes+1
setRuns(newRuns1)
setSixes(total)
    }


    return(
        <div>
            <p> sixes: {sixes}</p>
            {
                runs>50 && <p>your score is: 50</p>
            }
<p>runs: {runs}</p>
<button onClick={addHandler}>add</button>
<button onClick={addHandler1}>add six</button>
        </div>
    )
}