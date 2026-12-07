export default function StudentCard({ name, id, gpa, major, avatar }) {
  return <article className="student-card"><div className="profile"><img className="avatar" src={avatar} alt={`${name} profile`} width="64" height="64" /><p className="student-id">ID / {id}</p><h3>{name}</h3><p>{major}</p></div><div className="card-stats">GPA: {gpa.toFixed(2)}</div></article>;
}

