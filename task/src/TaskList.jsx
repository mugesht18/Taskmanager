export default function TaskList({
  tasks,
  toggleTask,
  deleteTask,
}) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`task-item ${
            task.completed ? "completed" : ""
          }`}
        >
          <span
            className="text"
            onClick={() => toggleTask(task.id)}
          >
            {task.text}
          </span>

          <span
            className="delete"
            onClick={() => deleteTask(task.id)}
          >
            ✖
          </span>
        </li>
      ))}
    </ul>
  );
}