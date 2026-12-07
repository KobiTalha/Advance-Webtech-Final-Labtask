import SortControls from './components/SortControls';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import { useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import StudentCard from './components/StudentCard';
import StatBadge from './components/StatBadge';
import { initialStudents } from './data/students';

export default function App() {
  const [students, setStudents] = useState([]);
  const [favorites, setFavorites] = useState({});
  function changeFavorite(id, next) {
    setFavorites(previous => ({ ...previous, [id]: next }));
  }
  const [sort, setSort] = useState('default');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1500);
    const visibleStudents = students.filter(student => [student.name, student.major].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  // filter creates a fresh array, preserving the source order for Default order.
  if (sort === 'gpa') visibleStudents.sort((a, b) => b.gpa - a.gpa);
  if (sort === 'name') visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  useEffect(() => {
    document.title = 'Dashboard — ' + visibleStudents.length + ' Students';
  }, [visibleStudents.length]);
  return () => clearTimeout(timer);
  }, []);
  const visibleStudents = students.filter(student => [student.name, student.major].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  // filter creates a fresh array, preserving the source order for Default order.
  if (sort === 'gpa') visibleStudents.sort((a, b) => b.gpa - a.gpa);
  if (sort === 'name') visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  useEffect(() => {
    document.title = 'Dashboard — ' + visibleStudents.length + ' Students';
  }, [visibleStudents.length]);
  return (
    <div className="dashboard">
      <DashboardHeader favoriteCount={Object.values(favorites).filter(Boolean).length} />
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
          <SearchBar query={query} onQueryChange={setQuery} /><SortControls sort={sort} onSortChange={setSort} />{loading && <LoadingSpinner />}<div className="student-grid">{visibleStudents.map(student => <StudentCard key={student.id} {...student} isFavorite={Boolean(favorites[student.id])} onFavoriteChange={changeFavorite} />)}</div>
        </section>
      </main>
      <footer id="about">Campus / Student success, together.</footer>
    </div>
  );
}
App.propTypes = {};












