import PropTypes from 'prop-types';
export default function SortControls({ sort, onSortChange }) {
  return <div className="sort-controls" role="group" aria-label="Sort students">{[['default', 'Default order'], ['name', 'Name (A–Z)'], ['gpa', 'GPA (high to low)']].map(([value, label]) => <button key={value} type="button" aria-pressed={sort === value} onClick={() => onSortChange(value)}>{label}</button>)}</div>;
}
SortControls.propTypes = { sort: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired, onSortChange: PropTypes.func.isRequired };
