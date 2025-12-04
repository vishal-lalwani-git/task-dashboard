import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [value, setValue] = useState("");
  const [error, setError] = useState(""); // NEW: simple validation feedback

  const addTask = () => {
    if (value.trim().length === 0) {
      setError("Task cannot be empty"); // NEW
      return;
    }

    const newTask = { id: Date.now(), text: value.trim() }; // UPDATED: better id + trim
    setTasks((prev) => [...prev, newTask]);
    setValue("");
    setError(""); // NEW: clear error
  };

  const removeTask = (id) => {
    const filtered = tasks.filter((t) => t.id !== id);
    setTasks(filtered);
  };

  return (
    <div style={{ padding: 20, maxWidth: 400 }}>
      <h2>Task Dashboard</h2>

      <input
        placeholder="Add task"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={addTask} style={{ marginLeft: 10 }}>
        Add
      </button>

      {/* NEW: show simple error */}
      {error && (
        <p style={{ color: "red", marginTop: 6, fontSize: 14 }}>{error}</p>
      )}

      <ul style={{ marginTop: 20 }}>
        {tasks.map((t) => (
          <li key={t.id} style={{ marginBottom: 8 }}>
            {t.text}
            <button
              onClick={() => removeTask(t.id)}
              style={{
                marginLeft: 10,
                background: "tomato",
                color: "white",
                border: "none",
                padding: "2px 6px",
                cursor: "pointer",
              }}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
