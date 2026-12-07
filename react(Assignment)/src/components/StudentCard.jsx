export default function StudentCard({ name, course, semester }) {
  return (
    <article className="student-card">
      <div className="avatar">{name.charAt(0).toUpperCase()}</div>
      <div>
        <h3>{name}</h3>
        <p>{course}</p>
        <span className="small-tag">Semester {semester}</span>
      </div>
    </article>
  );
}
