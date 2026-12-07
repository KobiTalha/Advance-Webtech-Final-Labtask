import { useContext } from 'react';
import { StudentContext } from '../context/StudentContext';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

export default function StudentCard({ name, id, gpa, major, avatar, courses = [], credits = 0 }) {
  const { favorites, changeFavorite, removeStudent } = useContext(StudentContext);
  const favorite = Boolean(favorites[id]);
  return (
    <article className="student-card">
      <div className="profile">
        <img className="avatar" src={avatar} alt={`${name} profile`} width="64" height="64" />
        <p className="student-id">ID / {id}</p>
        <h3>{name}</h3><p>{major}</p>
      </div>
      <div className="card-stats"><StatBadge label="GPA" value={gpa.toFixed(2)} /><StatBadge label="Credits" value={credits} /></div>
      <div className="courses" aria-label="Enrolled courses">{courses.map(course => <CourseTag key={course.courseName} {...course} />)}</div>
      <button type="button" className={`favorite-button ${favorite ? "is-favorite" : ""}`} aria-pressed={favorite} aria-label={`Favorite ${name}`} onClick={() => { changeFavorite(id, !favorite); }}>{favorite ? "★ Favorited" : "☆ Favorite"}</button>
      <button type="button" className="remove-button" aria-label={`Remove student ${name}`} onClick={() => removeStudent(id)}>Remove student</button>
    </article>
  );
}
StudentCard.propTypes = {

  name: PropTypes.string.isRequired, id: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired, major: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired, credits: PropTypes.number,
  courses: PropTypes.arrayOf(PropTypes.shape({ courseName: PropTypes.string.isRequired, color: PropTypes.string })),
};





