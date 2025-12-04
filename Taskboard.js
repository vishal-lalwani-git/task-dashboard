import { useState } from "react";

function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [search, setSearch] = useState(""); // NEW: simple search filter

  const addTask = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
      createdAt: new Date().toLocaleString(), // NEW: timestamp field
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // NEW: simple, optional filtering
  const filteredTasks = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20, maxWidth: 450 }}>
      <h2>Task Board</h2>

      <div>
        <input
          placeholder="New task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTask} style={{ marginLeft: 10 }}>
          Add
        </button>
      </div>

      {/* NEW: search bar */}
      <div style={{ marginTop: 15 }}>
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <ul style={{ marginTop: 20 }}>
        {filteredTasks.map((t) => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            <strong>{t.text}</strong>
            <span style={{ marginLeft: 10, fontSize: 12, color: "#777" }}>
              ({t.createdAt})
            </span>
            <button
              onClick={() => deleteTask(t.id)}
              style={{
                marginLeft: 12,
                background: "#e63946",
                color: "white",
                border: "none",
                padding: "3px 7px",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTasks.length === 0 && (
        <p style={{ color: "#666" }}>No tasks found.</p>
      )}
    </div>
  );
}

export default TaskBoard;
