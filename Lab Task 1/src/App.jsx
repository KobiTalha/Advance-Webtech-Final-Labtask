import StatBadge from './components/StatBadge';
import StudentCard from './components/StudentCard';
import DashboardHeader from './components/DashboardHeader';
export default function App() {
  return <div className="dashboard"><main id="overview"><DashboardHeader /><section className="welcome"><p className="eyebrow">ACADEMIC WORKSPACE / FALL 2026</p><h2>Every student. A world of potential.</h2><p>Meet your campus community and explore what everyone is learning.</p></section><section className="summary" aria-label="Dashboard statistics"><StatBadge label="Students" value={1} /><StatBadge label="Semester" value="Fall 2026" /></section><section id="students" aria-labelledby="students-heading"><h2 id="students-heading">Student directory</h2><div className="student-grid"><StudentCard courses={[{ courseName: "Web Engineering", color: "#315e47" }]} avatar="/avatar.svg" name="Ayesha Rahman" id="2026001" gpa={3.92} major="Computer Science" /></div></section></main><footer id="about">Campus / Student success, together.</footer></div>;
}







