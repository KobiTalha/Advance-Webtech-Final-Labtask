import PropTypes from 'prop-types';
export default function CourseTag({ courseName, color = '#315e47' }) {
  return <span className="course-tag" style={{ color, borderColor: color }}>{courseName}</span>;
}

CourseTag.propTypes = { courseName: PropTypes.string.isRequired, color: PropTypes.string };
