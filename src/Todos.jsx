import React, { useEffect, useState } from 'react';

const Todos = () => {
    const [text, setText]=useState("")
    const [todos,setTodos]=useState(()=>{
        const saved= localStorage.getItem("todos")
        return saved? JSON.parse(saved):[];
    })

    useEffect(()=>{
localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])

    const addHandler=()=>{
        if(text.trim()==="") return;
  const newTodo={ text:text, completed:false}
  setTodos([...todos,newTodo])
  setText("")
    }

    const deleteHandler=(index)=>{
     const newTodo=todos.filter((_,i)=>i!==index )
setTodos(newTodo)
    }

    const toggle=(index)=>{
        const newTodos=todos.map((todo,i)=>i===index?{...todo, completed: !todo.completed}:todo)
        setTodos(newTodos)
    }
    return (
        <div>
         <input type="text" value={text} onChange={(e)=>setText(e.target.value)} />
         <button onClick={addHandler}>add</button>
         <ul>
            {
                todos.map((todo,index)=>(
                    <li key={index}
                    style={{
            //   margin: "10px 0",
              textDecoration: todo.completed ? "line-through" : "none",
              color: todo.completed ? "red" : "black",
            }}>
                        
                      <input type="checkbox" onChange={()=> toggle(index)} />  
                        {todo.text}
                    
                    <button onClick={()=>deleteHandler(index)}>cross</button>
                    </li>
                ))
            }
         </ul>
        </div>
    );
};

export default Todos;