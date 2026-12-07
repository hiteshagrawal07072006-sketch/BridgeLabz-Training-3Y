import SectionTitle from "../components/SectionTitle";
import StudentCard from "../components/StudentCard";
import { Link } from "react-router-dom";

const topics = [
  ["JSX", "Write HTML-like syntax inside JavaScript."],
  ["Components & Props", "Build reusable UI and pass data from parent to child."],
  ["State & Forms", "Update the interface and manage user input."],
  ["Routing & Flux", "Navigate between views and understand one-way data flow."]
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <span className="eyebrow">FRONT-END PRACTICAL</span>
          <h1>Learn React by<br /><span>building examples.</span></h1>
          <p>A small working project demonstrating the main React.js topics from the supplied notes.</p>
          <Link className="button button-light" to="/concepts">Explore practicals <span>→</span></Link>
        </div>
        <div className="hero-orbit"><div className="react-logo">⚛</div><span>Components</span><span>Props</span><span>State</span></div>
      </section>

      <SectionTitle eyebrow="OVERVIEW" title="What this project covers" description="Use the navigation to try each concept in the browser." />
      <div className="topic-grid">
        {topics.map(([title, description], index) => (
          <article className="topic-card" key={title}>
            <span className="topic-number">0{index + 1}</span>
            <h3>{title}</h3><p>{description}</p>
          </article>
        ))}
      </div>

      <section className="panel">
        <SectionTitle eyebrow="PROPS EXAMPLE" title="Parent passes data to child" description="StudentCard is one reusable component rendered with different props." />
        <div className="student-grid">
          <StudentCard name="Aarav Sharma" course="B.Tech Computer Science" semester={5} />
          <StudentCard name="Priya Verma" course="B.Tech Information Technology" semester={4} />
          <StudentCard name="Rahul Singh" course="BCA" semester={3} />
        </div>
      </section>
    </>
  );
}
