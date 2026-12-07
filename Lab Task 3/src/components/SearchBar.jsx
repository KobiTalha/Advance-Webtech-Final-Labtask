import PropTypes from 'prop-types';
export default function SearchBar({ query, onQueryChange }) {
  return <div className="search-bar"><label htmlFor="student-search">Search students</label><input id="student-search" type="search" placeholder="Search by name or major..." value={query} onChange={event => onQueryChange(event.target.value)} /></div>;
}
SearchBar.propTypes = { query: PropTypes.string.isRequired, onQueryChange: PropTypes.func.isRequired };
