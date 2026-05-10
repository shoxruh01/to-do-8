import { useState } from "react";

import "./App.css";

function App() {

  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  function addTodo() {

    if (!text) return;

    setTodos([...todos, text]);

    setText("");
  }

  return (
    <div className="container">

      <h1>Todo App</h1>

      <div className="box">

        <input  type="text"  placeholder="Todo yozing..."  value={text}  onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addTodo}>
          Qo'shish
        </button>
      </div>

      {todos.map((todo, index) => (

        <div className="todo" key={index}>

          <p>{todo}</p>

        </div>
      ))}
    </div>
  );
}

export default App;