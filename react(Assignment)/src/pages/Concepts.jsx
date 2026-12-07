import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import ReusableButton from "../components/ReusableButton";

export default function Concepts() {
  const [count, setCount] = useState(0);
  const [showMessage, setShowMessage] = useState(true);

  return (
    <>
      <SectionTitle eyebrow="PRACTICAL 01" title="Components, JSX, props & state" description="A functional component returns JSX. Props provide read-only inputs, while state stores data that can change." />

      <section className="panel">
        <h2>1. JSX example</h2>
        <p className="muted">The heading below is JSX returned by this React component.</p>
        <div className="demo-output"><h3>Hello React!</h3><p>JSX lets us describe the UI with HTML-like syntax inside JavaScript.</p></div>
        <pre><code>{`function Welcome() {
  return <h2>Hello React!</h2>;
}`}</code></pre>
      </section>

      <section className="panel">
        <h2>2. Reusable button component</h2>
        <p className="muted">The same component is reused with different labels and colors.</p>
        <div className="button-row">
          <ReusableButton label="Save" color="green" onClick={() => alert("Saved!")} />
          <ReusableButton label="Update" color="blue" onClick={() => alert("Updated!")} />
          <ReusableButton label="Delete" color="red" onClick={() => alert("Deleted!")} />
        </div>
        <pre><code>{`function ReusableButton({ label, color }) {
  return <button className={color}>{label}</button>;
}`}</code></pre>
      </section>

      <section className="panel">
        <h2>3. useState counter</h2>
        <p className="muted">Click the buttons. Updating state causes React to render the new value.</p>
        <div className="counter">
          <button className="counter-control" onClick={() => setCount(count - 1)} aria-label="Decrease">−</button>
          <strong>{count}</strong>
          <button className="counter-control" onClick={() => setCount(count + 1)} aria-label="Increase">+</button>
        </div>
        <button className="text-button" onClick={() => setCount(0)}>Reset counter</button>
        <pre><code>{`const [count, setCount] = useState(0);
<button onClick={() => setCount(count + 1)}>Increase</button>`}</code></pre>
      </section>

      <section className="panel">
        <h2>4. Conditional rendering</h2>
        <button className="button button-blue" onClick={() => setShowMessage(!showMessage)}>
          {showMessage ? "Hide" : "Show"} message
        </button>
        {showMessage && <p className="success-message">React displays this message because showMessage is true.</p>}
      </section>
    </>
  );
}
