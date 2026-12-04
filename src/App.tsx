import { useEffect, useState } from "react";

type Task = {id: number; title: string; done: boolean};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  async function refresh() {
    const response = await fetch("/api/tasks");
    if (!response.ok) throw new Error("Could not load tasks");
    setTasks(await response.json());
  }

  useEffect(() => { refresh().catch(e => setError(e.message)); }, []);

  async function addTask(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/tasks", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({title})
    });
    const data = await response.json();
    if (!response.ok) return setError(data.error);
    setTasks(current => [...current, data]);
    setTitle("");
  }

  async function toggle(task: Task) {
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({done: !task.done})
    });
    if (response.ok) setTasks(current => current.map(t => t.id === task.id ? {...t, done: !t.done} : t));
  }

  return <main className="wrap">
    <header><div><span className="kicker">WORKSPACE / OPERATIONS</span><h1>Team tasks</h1><p>Keep the team's next steps in one place.</p></div><div className="count">{tasks.length}<small> tasks</small></div></header>
    <form onSubmit={addTask}><input value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" /><button>Add task</button></form>
    {error && <p className="error">{error}</p>}
    <section className="list">{tasks.map(task => <label className="task" key={task.id}><input type="checkbox" checked={task.done} onChange={() => toggle(task)} /><span className={task.done ? "done" : ""}>{task.title}</span></label>)}</section>
  </main>;
}
