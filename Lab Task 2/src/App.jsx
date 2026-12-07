import { useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import { initialStudents } from './data/students';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="dashboard">
      <DashboardHeader />
      <main id="overview">
        <section className="welcome">
          <p className="eyebrow">ACADEMIC WORKSPACE / FALL 2026</p>
          <h2>Every student.<br />A world of potential.</h2>
          <p>Meet your campus community and explore what everyone is learning.</p>
        </section>
        <section className="summary" aria-label="Dashboard statistics">
          <StatBadge label="Students" value={students.length} />
          <StatBadge label="Average GPA" value={(students.length ? students.reduce((sum, s) => sum + s.gpa, 0) / students.length : 0).toFixed(2)} />
          <StatBadge label="Semester" value="Fall 2026" />
        </section>
        <section id="students" aria-labelledby="students-heading">
          <div className="section-heading"><div><p className="eyebrow">THE CAMPUS COMMUNITY</p><h2 id="students-heading">Student directory</h2></div><span>Learn. Connect. Grow.</span></div>
          <p role="status">{loading ? "Loading students..." : `${students.length} students loaded`}</p><div className="student-grid">{students.map(student => <StudentCard key={student.id} {...student} />)}</div>
        </section>
      </main>
      <footer id="about">Campus / Student success, together.</footer>
    </div>
  );
}
App.propTypes = {};



