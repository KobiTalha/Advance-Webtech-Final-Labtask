import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';
export default function SearchBar() {
  const { query, setQuery: onQueryChange } = useContext(StudentContext);
  return <div className="search-bar"><label htmlFor="student-search">Search students</label><input id="student-search" type="search" placeholder="Search by name or major..." value={query} onChange={event => onQueryChange(event.target.value)} /></div>;
}
SearchBar.propTypes = {};
