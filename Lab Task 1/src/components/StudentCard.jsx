export default function StudentCard({ name, id, gpa, major }) {
  return <article className="student-card"><div className="profile"><p className="student-id">ID / {id}</p><h3>{name}</h3><p>{major}</p></div><div className="card-stats">GPA: {gpa.toFixed(2)}</div></article>;
}
