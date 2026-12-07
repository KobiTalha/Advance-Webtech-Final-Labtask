import StatBadge from './StatBadge';
import CourseTag from './CourseTag';
export default function StudentCard({ name, id, gpa, major, avatar, courses = [], credits = 0 }) {
  return <article className="student-card"><div className="profile"><img className="avatar" src={avatar} alt={`${name} profile`} width="64" height="64" /><p className="student-id">ID / {id}</p><h3>{name}</h3><p>{major}</p></div><div className="card-stats"><StatBadge label="GPA" value={gpa.toFixed(2)} /><StatBadge label="Credits" value={credits} /></div><div className="courses" aria-label="Enrolled courses">{courses.map(course => <CourseTag key={course.courseName} {...course} />)}</div></article>;
}



