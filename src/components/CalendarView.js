import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css"; // base styles
import "../styles/Calendar.css";           // custom overrides


function CalendarView({ todos, selectedDate, onChangeDate }) {
  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const hasTodo = todos.some(
        (todo) => todo.date.toDateString() === date.toDateString()
      );
      return hasTodo ? <span style={{ color: "red" }}>•</span> : null;
    }
  };

  return (
    <Calendar
      value={selectedDate}
      onChange={onChangeDate}
      tileContent={tileContent}
    />
  );
}

export default CalendarView;
