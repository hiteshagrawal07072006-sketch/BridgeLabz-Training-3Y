import { useEffect, useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { TaskActions, TaskStore } from "../fluxStore";

export default function FluxDemo() {
  const [tasks, setTasks] = useState(TaskStore.getTasks());
  const [input, setInput] = useState("");

  useEffect(() => TaskStore.subscribe(() => setTasks([...TaskStore.getTasks()])), []);

  function addTask(event) {
    event.preventDefault();
    if (!input.trim()) return;
    TaskActions.addTask(input.trim());
    setInput("");
  }

  return (
    <>
      <SectionTitle eyebrow="PRACTICAL 03" title="Flux one-way data flow" description="This small example demonstrates Actions → Dispatcher → Store → View using the Flux Dispatcher package." />
      <section className="panel">
        <div className="flow-row">
          {["Action", "Dispatcher", "Store", "View"].map((step, i) => (
            <div className="flow-step" key={step}><span>0{i + 1}</span><strong>{step}</strong></div>
          ))}
        </div>
        <p className="muted">When you add or remove a task, an action is dispatched, the store changes its data, and the React view receives an update.</p>
      </section>
      <section className="panel">
        <h2>Task list</h2>
        <form className="task-form" onSubmit={addTask}>
          <input value={input} onChange={event => setInput(event.target.value)} placeholder="Write a task..." aria-label="New task" />
          <button className="button button-blue" type="submit">Add task</button>
        </form>
        {tasks.length === 0 ? <p className="empty-state">No tasks yet. Add your first task.</p> : (
          <ul className="task-list">
            {tasks.map(task => <li key={task.id}><span>{task.text}</span><button className="remove-button" onClick={() => TaskActions.removeTask(task.id)}>Remove</button></li>)}
          </ul>
        )}
      </section>
    </>
  );
}
