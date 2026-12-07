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
  return <StudentContext.Provider value={{ students, loading }}>{children}</StudentContext.Provider>;
}
StudentProvider.propTypes = { children: PropTypes.node.isRequired };
