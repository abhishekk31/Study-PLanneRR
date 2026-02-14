import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const clearAll = () => setTasks([]);

  return (
    <div style={{
      minHeight: "100vh",
      width: "100%",
      background: "linear-gradient(135deg,#0f172a,#1e3a8a,#4f46e5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "Poppins, sans-serif"
    }}>

      <div style={{
        width: "100%",
        maxWidth: "600px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(15px)",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
        animation: "fadeIn 0.5s ease"
      }}>

        <h1 style={{
          color: "white",
          textAlign: "center",
          marginBottom: "10px"
        }}>
          📘 Study Planner
        </h1>

        <p style={{
          textAlign: "center",
          color: "#c7d2fe",
          marginBottom: "20px"
        }}>
          Tasks: {tasks.length}
        </p>

        {/* Input Section */}
        <div style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px"
        }}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Enter study task..."
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "14px",
              borderRadius: "12px",
              border: "none",
              outline: "none"
            }}
          />

          <button
            onClick={addTask}
            style={{
              background: "linear-gradient(45deg,#6366f1,#8b5cf6)",
              border: "none",
              padding: "14px 22px",
              color: "white",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            Add
          </button>

          <button
            onClick={clearAll}
            style={{
              background: "#ef4444",
              border: "none",
              padding: "14px 22px",
              color: "white",
              borderRadius: "12px",
              cursor: "pointer"
            }}
          >
            Clear
          </button>
        </div>

        {/* Tasks List */}
        {tasks.map((t, i) => (
          <div key={i}
            style={{
              background: "rgba(255,255,255,0.1)",
              padding: "16px",
              marginBottom: "12px",
              borderRadius: "14px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transition: "0.3s",
              transform: "scale(1)"
            }}
          >
            <span
              onClick={() => toggleTask(i)}
              style={{
                color: "white",
                cursor: "pointer",
                fontSize: "15px",
                textDecoration: t.done ? "line-through" : "none"
              }}
            >
              {t.text}
            </span>

            <button
              onClick={() => deleteTask(i)}
              style={{
                background: "#ef4444",
                border: "none",
                color: "white",
                padding: "8px 14px",
                borderRadius: "10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}
