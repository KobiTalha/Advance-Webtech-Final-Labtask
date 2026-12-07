export default function CourseTag({ courseName, color = '#315e47' }) {
  return <span className="course-tag" style={{ color, borderColor: color }}>{courseName}</span>;
}
