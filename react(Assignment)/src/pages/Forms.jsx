import { useState } from "react";
import SectionTitle from "../components/SectionTitle";

export default function Forms() {
  const [form, setForm] = useState({ name: "", email: "", course: "B.Tech CSE" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function resetForm() {
    setForm({ name: "", email: "", course: "B.Tech CSE" });
    setSubmitted(false);
  }

  return (
    <>
      <SectionTitle eyebrow="PRACTICAL 02" title="Controlled form in React" description="Input values are stored in component state. onChange updates state and onSubmit processes the form." />
      <section className="panel form-panel">
        <form onSubmit={handleSubmit}>
          <label>Full name
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
          </label>
          <label>Email address
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="name@example.com" required />
          </label>
          <label>Course
            <select name="course" value={form.course} onChange={handleChange}>
              <option>B.Tech CSE</option>
              <option>B.Tech IT</option>
              <option>BCA</option>
              <option>MCA</option>
            </select>
          </label>
          <div className="button-row">
            <button className="button button-blue" type="submit">Submit form</button>
            <button className="button button-outline" type="button" onClick={resetForm}>Reset</button>
          </div>
        </form>
        {submitted && (
          <div className="success-message result-box">
            <strong>Form submitted successfully!</strong>
            <p>Name: {form.name}</p><p>Email: {form.email}</p><p>Course: {form.course}</p>
          </div>
        )}
      </section>
      <section className="panel">
        <h2>Important concepts</h2>
        <ul className="clean-list">
          <li><strong>value:</strong> connects an input to its state value.</li>
          <li><strong>onChange:</strong> updates state when the user types or selects.</li>
          <li><strong>onSubmit:</strong> handles submission; preventDefault stops a page reload.</li>
        </ul>
      </section>
    </>
  );
}
