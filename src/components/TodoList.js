import React from "react";

function TodoList({ todos, selectedDate }) {
  const todosForDate = todos.filter(
    (todo) => todo.date.toDateString() === selectedDate.toDateString()
  );

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Tasks for {selectedDate.toDateString()}:</h3>
      <ul>
        {todosForDate.length > 0 ? (
          todosForDate.map((todo, index) => (
            <li key={index}>✅ {todo.task}</li>
          ))
        ) : (
          <li>No tasks for this day</li>
        )}
      </ul>
    </div>
  );
}

export default TodoList;
