import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from './StudentContext';
import { initialStudents } from '../data/students';
export default function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => { setStudents(initialStudents); setLoading(false); }, 1500);
    return () => clearTimeout(timer);
  }, []);
  const [sort, setSort] = useState('default');
  const [query, setQuery] = useState('');
  const visibleStudents = students.filter(student => [student.name, student.major].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  // filter creates a fresh array, preserving the source order for Default order.
  if (sort === 'gpa') visibleStudents.sort((a, b) => b.gpa - a.gpa);
  if (sort === 'name') visibleStudents.sort((a, b) => a.name.localeCompare(b.name));
  const [favorites, setFavorites] = useState({});
  function changeFavorite(id, next) {
    setFavorites(previous => ({ ...previous, [id]: next }));
  }
  return <StudentContext.Provider value={{ students, loading, query, setQuery, sort, setSort, visibleStudents, favorites, changeFavorite }}>{children}</StudentContext.Provider>;
}
StudentProvider.propTypes = { children: PropTypes.node.isRequired };


