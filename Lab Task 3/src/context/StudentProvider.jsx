import { readStudents, STORAGE_KEY } from '../utils/storage';
import { canonicalId, validateStudent } from '../utils/validation';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from './StudentContext';
import { initialStudents } from '../data/students';
export default function StudentProvider({ children }) {
  const [saved] = useState(readStudents);
  const [students, setStudents] = useState(saved.students ?? []);
  const [storageWarning, setStorageWarning] = useState(saved.warning);
  const [loading, setLoading] = useState(saved.students === null);
  useEffect(() => {
    if (saved.students !== null) return;
    const timer = setTimeout(() => { setStudents(initialStudents); setLoading(false); }, 1500);
    return () => clearTimeout(timer);
  }, [saved]);
  useEffect(() => {
    if (loading) return; // Never overwrite storage with the temporary empty loading state.
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(students)); }
    catch { setStorageWarning('Changes are available in this session, but browser storage could not save them.'); }
  }, [students, loading]);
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
  function removeStudent(id) {
    setStudents(previous => previous.filter(student => student.id !== id));
    setFavorites(previous => {
      const remaining = { ...previous };
      delete remaining[id];
      return remaining;
    });
  }
  function addStudent(values) {
    if (loading) return { id: 'Please wait for the roster to load.' };
    const errors = validateStudent(values, students);
    if (Object.keys(errors).length) return errors;
    const student = {
      id: canonicalId(values.id), name: values.name.trim(), major: values.major.trim(),
      gpa: Number(values.gpa), credits: 0, avatar: '/avatar.svg',
      courses: [...new Set(values.courses.split(',').map(course => course.trim()).filter(Boolean))].map(courseName => ({ courseName, color: '#315e47' })),
    };
    setStudents(previous => [...previous, student]);
    // Clear search so the new record is immediately visible in the directory.
    setQuery('');
    return {};
  }
  return <StudentContext.Provider value={{ students, loading, storageWarning, query, setQuery, sort, setSort, visibleStudents, favorites, changeFavorite, addStudent, removeStudent }}>{children}</StudentContext.Provider>;
}
StudentProvider.propTypes = { children: PropTypes.node.isRequired };
