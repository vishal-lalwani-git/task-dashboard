import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [value, setValue] = useState("");

  const addTask = () => {
    if (value.length === 0) return;
    const newTask = { id: Math.random(), text: value };
    setTasks([...tasks, newTask]);
    setValue("");
  };

  const removeTask = (id) => {
    let filtered = tasks.filter((t) => t.id != id);
    setTasks(filtered);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Task Dashboard</h2>

      <input
        placeholder="Add task"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.text}
            <button onClick={() => removeTask(t.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
