import React, { useEffect, useState } from "react";
import axios from "axios";

type Task = {
  id: string;
  description: string;
  isCompleted: boolean;
  createdAt: string;
};

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 3000
});

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [desc, setDesc] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tasks. Make sure backend is running on http://localhost:5000");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    try {
      const res = await api.post("/tasks", { description: desc });
      setTasks(prev => [...prev, res.data]);
      setDesc("");
    } catch (err: any) {
      alert(err?.response?.data?.error ?? "Failed to add task");
    }
  };

  const toggleTask = async (id: string) => {
    try {
      const res = await api.put(`/tasks/${id}/toggle`);
      setTasks(prev => prev.map(t => t.id === id ? res.data : t));
    } catch (err) {
      alert("Failed to toggle task");
    }
  };

  const deleteTask = async (id: string) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  return (
    <div className="p-6">
      <div className="container bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-4">Basic Task Manager</h1>

        <form onSubmit={addTask} className="flex gap-2 mb-4">
          <input
            className="flex-1 border rounded p-2"
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="New task description"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
        </form>

        {loading ? <div>Loading tasks...</div> : (
          <ul>
            {tasks.length === 0 && <div className="text-gray-600">No tasks yet.</div>}
            {tasks.map(t => (
              <li key={t.id} className="flex items-center justify-between border-b py-2">
                <div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={t.isCompleted} onChange={() => toggleTask(t.id)} />
                    <span className={t.isCompleted ? "line-through text-gray-500" : ""}>{t.description}</span>
                  </label>
                  <div className="text-xs text-gray-400">{new Date(t.createdAt).toLocaleString()}</div>
                </div>
                <div>
                  <button onClick={() => deleteTask(t.id)} className="text-sm text-red-600">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
