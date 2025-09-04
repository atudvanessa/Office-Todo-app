import TodoItem from "./TodoItem";

function TodoList({ tasks, filter, toggleTask, deleteTask }) {
  const filtered = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    if (filter === "High") return task.priority === "High";
    return true;
  });

  return (
    <ul>
      {filtered.length === 0 ? (
        <p>No tasks yet. 🎉</p>
      ) : (
        filtered.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;
