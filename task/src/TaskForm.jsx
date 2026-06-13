import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!value.trim()) return;

    addTask(value);
    setValue("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="add-input"
        type="text"
        placeholder="Enter a new task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button className="add-task-btn" type="submit">
        Add Task
      </button>
    </form>
  );
}