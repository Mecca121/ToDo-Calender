// Utility functions for working with dates in the Todo app

/**
 * Format a Date object into a readable string (e.g., "Nov 28, 2025")
 */
export function formatDate(date) {
  if (!(date instanceof Date)) return "";
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Check if two Date objects represent the same calendar day
 */
export function isSameDay(date1, date2) {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Group todos by date
 * @param {Array} todos - Array of { task, date }
 * @returns {Object} - { "2025-11-28": [todo1, todo2], ... }
 */
export function groupTodosByDate(todos) {
  return todos.reduce((acc, todo) => {
    const key = todo.date.toISOString().split("T")[0]; // YYYY-MM-DD
    if (!acc[key]) acc[key] = [];
    acc[key].push(todo);
    return acc;
  }, {});
}

/**
 * Get today's date (without time)
 */
export function getToday() {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}
