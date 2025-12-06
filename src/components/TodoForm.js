import React, { useState } from "react";

function TodoForm({ onAdd }) {
  const [task, setTask] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;
    onAdd(task);
    setTask("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{ width: "70%", padding: "8px" }}
      />
      <button type="submit" style={{ marginLeft: "10px" }}>
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;
