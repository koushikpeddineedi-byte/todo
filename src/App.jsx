import React, { useState } from "react";
import data from "./Data/mock-data.json"; // Import JSON once

function App() {
  const [todos, setTodos] = useState(data.todos);
  const [newTask, setNewTask] = useState("");

  // ✅ Add new task
  const addTask = () => {
    if (!newTask.trim()) return;
    const newTodo = {
      id: Date.now(),
      task: newTask,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNewTask("");
  };

  // ✅ Toggle complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // ✅ Delete task
  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
  <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
    <h1 style={{ textAlign: "center" }}>To-Do App</h1>

    {/* Input to add new task */}
    <div
      style={{
        marginBottom: "20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <input
        type="text"
        value={newTask}
        placeholder="Enter new task"
        onChange={(e) => setNewTask(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button onClick={addTask} style={{ padding: "8px 12px" }}>
        Add Task
      </button>
    </div>

    {/* Centered task list */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
      }}
    >
      <ul style={{ listStyle: "none", padding: 0, width: "400px" }}>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "#f9f9f9",
              padding: "10px",
              borderRadius: "6px",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span
              style={{
                flex: 1,
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.task}
            </span>
            <button
              onClick={() => deleteTask(todo.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}
export default App;
