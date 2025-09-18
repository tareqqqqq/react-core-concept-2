import { useState, useEffect } from "react";

export default function TodoApp() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(() => {
    // localStorage থেকে ডাটা প্রথমেই লোড হবে
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // todos পরিবর্তন হলে localStorage এ save হবে
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (task.trim() === "") return;
    const newTodo = { text: task, completed: false };
    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleComplete = (index) => {
    const newTodos = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App ✅</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Write a task"
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((todo, index) =>  (
          <li
            key={index}
            // style={{
            //   margin: "10px 0",
            //   textDecoration: todo.completed ? "line-through" : "none",
            //   color: todo.completed ? "gray" : "black",
            // }}

          >
            {/* ✅ checkbox দিয়ে toggle */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(index)}
            />

            <span style={{ marginLeft: "8px" }}>{todo.text}</span>

            <button
              onClick={() => deleteTodo(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
