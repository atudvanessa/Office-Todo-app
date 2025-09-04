import { useState } from "react";

function TodoItem({ task, toggleTask, deleteTask, updateNotes }) {
  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState(task.notes);

  const saveNotes = () => {
    updateNotes(task.id, notes);
    setEditing(false);
  };

  return (
    <li className="todo-item">
      <div>
        <span
          className={`todo-text ${task.completed ? "completed" : ""}`}
          onClick={() => toggleTask(task.id)}
        >
          {task.text}
        </span>
        <div className="meta">
          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          {task.dueDate && <span> | Due: {task.dueDate}</span>}
        </div>

        {editing ? (
          <div style={{ marginTop: "8px" }}>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              style={{ width: "100%", padding: "5px", borderRadius: "4px" }}
              placeholder="Add notes here..."
            />
            <button onClick={saveNotes}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        ) : (
          task.notes && <p style={{ marginTop: "5px" }}>{task.notes}</p>
        )}

        <button style={{ marginTop: "5px" }} onClick={() => setEditing(!editing)}>
          {editing ? "Editing..." : "Edit Notes"}
        </button>
      </div>

      <button className="delete-btn" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;