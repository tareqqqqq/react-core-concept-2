
import './App.css'
import Counter from './Counter'

import Batsman from './Batsman'
function App() {
 
//   function handleClick(){
//     alert('i am clicked')
//   }
//   const handleClick3 =()=>{
// alert ('clicked3')
//   }
//   const handleClick5 =(num)=>{
//     const add= num+3
// alert (add)
//   }
   
   
  

  return (
    <>
      
      <h1>React Core Concept part -2</h1>

      <Batsman></Batsman>

      {/* <Counter></Counter> */}




      {/* <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('i am clicked2')
      }}>Click Me2</button>
      <button onClick={handleClick3}>Click Me3</button>
      <button onClick={()=>alert('click4')}>Click Me4</button>
      <button onClick={()=>handleClick5(5)}>Click Me5</button>
       */}
    </>
  )
}

export default App
