import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';
export default function SortControls() {
  const { sort, setSort: onSortChange } = useContext(StudentContext);
  return <div className="sort-controls" role="group" aria-label="Sort students">{[['default', 'Default order'], ['name', 'Name (A–Z)'], ['gpa', 'GPA (high to low)']].map(([value, label]) => <button key={value} type="button" aria-pressed={sort === value} onClick={() => onSortChange(value)}>{label}</button>)}</div>;
}
SortControls.propTypes = {};
