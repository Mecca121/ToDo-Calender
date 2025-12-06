import React, { useState } from "react";
import CalendarView from "../components/CalendarView";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import useLocalStorage from "../hooks/useLocalStorage";

function Home() {
  const [todos, setTodos] = useLocalStorage("todos", []); // ✅ persisted
  const [selectedDate, setSelectedDate] = useState(new Date());

  const addTodo = (task) => {
    setTodos([...todos, { task, date: selectedDate }]);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>📅 Todo App with Calendar (Persistent)</h2>
      <CalendarView
        todos={todos}
        selectedDate={selectedDate}
        onChangeDate={setSelectedDate}
      />
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} selectedDate={selectedDate} />
    </div>
  );
}

export default Home;
