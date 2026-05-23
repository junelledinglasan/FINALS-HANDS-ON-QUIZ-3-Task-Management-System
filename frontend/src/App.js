import { useState, useEffect } from "react";
import { ClipboardList, Plus, CheckCircle, Clock } from "lucide-react";

const API_URL = "https://dinglasanjunelle.pythonanywhere.com/api/tasks/";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask, is_completed: false }),
    });
    setNewTask("");
    fetchTasks();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <div style={styles.header}>
          <ClipboardList size={24} color="#4f46e5" />
          <h1 style={styles.title}>My Tasks</h1>
        </div>

        <div style={styles.row}>
          <input
            style={styles.input}
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button style={styles.btn} onClick={addTask}>
            <Plus size={18} color="#fff" />
          </button>
        </div>

        {tasks.length === 0 && (
          <p style={styles.empty}>No tasks yet!</p>
        )}

        {tasks.map((task) => (
          <div key={task.id} style={styles.task}>
            <div style={styles.taskLeft}>
              {task.is_completed
                ? <CheckCircle size={18} color="#16a34a" />
                : <Clock size={18} color="#f59e0b" />
              }
              <span style={{
                ...styles.taskTitle,
                textDecoration: task.is_completed ? "line-through" : "none",
                color: task.is_completed ? "#aaa" : "#333",
              }}>
                {task.title}
              </span>
            </div>
            <span style={task.is_completed ? styles.done : styles.pending}>
              {task.is_completed ? "Completed" : "Pending"}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#eef2ff",
    display: "flex",
    justifyContent: "center",
    paddingTop: "3rem",
    fontFamily: "'Segoe UI', sans-serif",
  },
  container: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    padding: "2rem",
    width: "100%",
    maxWidth: "500px",
    height: "fit-content",
    boxShadow: "0 8px 30px rgba(79,70,229,0.1)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    marginBottom: "1.5rem",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1e1b4b",
    margin: 0,
  },
  row: {
    display: "flex",
    gap: "0.5rem",
    marginBottom: "1.2rem",
  },
  input: {
    flex: 1,
    padding: "0.7rem 1rem",
    border: "1px solid #e0e7ff",
    borderRadius: "8px",
    fontSize: "0.9rem",
    outline: "none",
    backgroundColor: "#fafafa",
  },
  btn: {
    padding: "0.7rem 1rem",
    backgroundColor: "#4f46e5",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  task: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.8rem 1rem",
    borderRadius: "8px",
    border: "1px solid #e0e7ff",
    marginBottom: "0.5rem",
  },
  taskLeft: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  },
  taskTitle: {
    fontSize: "0.9rem",
  },
  done: {
    fontSize: "0.75rem",
    color: "#16a34a",
    fontWeight: "600",
    backgroundColor: "#dcfce7",
    padding: "0.25rem 0.6rem",
    borderRadius: "20px",
  },
  pending: {
    fontSize: "0.75rem",
    color: "#d97706",
    fontWeight: "600",
    backgroundColor: "#fef3c7",
    padding: "0.25rem 0.6rem",
    borderRadius: "20px",
  },
  empty: {
    color: "#aaa",
    textAlign: "center",
    margin: "1rem 0",
    fontSize: "0.9rem",
  },
};