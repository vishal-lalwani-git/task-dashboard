import React, { useState } from "react";

const initialTasks = [
    { id: 1, title: "Fix API bug", status: "todo" },
    { id: 2, title: "Write documentation", status: "in-progress" },
    { id: 3, title: "Create dashboard layout", status: "done" }
];

export default function TaskBoard() {
    const [tasks, setTasks] = useState(initialTasks);
    const [filter, setFilter] = useState("all");

    const filteredTasks = tasks.filter(task =>
        filter === "all" ? true : task.status === filter
    );

    function addTask() {
        const title = prompt("Task title?");
        if (!title) return;

        const newTask = {
            id: Date.now(),
            title,
            status: "todo"
        };

        setTasks([...tasks, newTask]);
    }

    return (
        <div style={{ padding: 20 }}>
            <h2>Task Board</h2>

            <div style={{ marginBottom: 10 }}>
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("todo")}>Todo</button>
                <button onClick={() => setFilter("in-progress")}>In Progress</button>
                <button onClick={() => setFilter("done")}>Done</button>

                <button style={{ marginLeft: 20 }} onClick={addTask}>
                    + Add Task
                </button>
            </div>

            <ul>
                {filteredTasks.map(task => (
                    <li key={task.id}>
                        <strong>{task.title}</strong> – {task.status}
                    </li>
                ))}
            </ul>
        </div>
    );
}
