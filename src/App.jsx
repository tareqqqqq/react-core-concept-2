
import './App.css'
import Counter from './Counter'

import Batsman from './Batsman'

import Users from './Users'
import { Suspense } from 'react'
import Friends from './Friends'
import Posts from './Posts'
import Players from './Player'
import TodoApp from './Todo'
import Todos from './Todos'


// const fetchUsers=fetch("https://jsonplaceholder.typicode.com/users")
// .then(res=> res.json())

// const fetchFriends=async()=>{
//   const res=await fetch("https://jsonplaceholder.typicode.com/users")
//   return res.json()
// }

// const fetchPosts=async()=>{
//   const res=await fetch("https://jsonplaceholder.typicode.com/posts")
//   return res.json()
// }
function App() {
  // const friendsPromise=fetchFriends()
//  const postsPromise=fetchPosts()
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

   <Todos></Todos>
    {/* <TodoApp></TodoApp> */}
      
      {/* <h1>React Core Concept part -2</h1> */}
{/* 
      <Players></Players>

<Suspense fallback={ <h3> loading...</h3> }>
<Posts postsPromise={postsPromise}></Posts>
</Suspense> */}
      {/* <Suspense fallback={<h3>loading....</h3>
      }>
<Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}
      {/* <Suspense fallback={<h3>loading...</h3>}>
<Users fetchUsers={fetchUsers}></Users>
      </Suspense>
   */}

      {/* <Batsman></Batsman> */}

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
