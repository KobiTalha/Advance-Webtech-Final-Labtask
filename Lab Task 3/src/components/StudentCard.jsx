import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import CourseTag from './CourseTag';
import StatBadge from './StatBadge';

export default function StudentCard({ name, id, gpa, major, avatar, courses = [], credits = 0, isFavorite = false, onFavoriteChange }) {
  const [favorite, setFavorite] = useState(isFavorite);
  // Keep the local toggle aligned with the parent when a card is remounted or updated.
  useEffect(() => { setFavorite(isFavorite); }, [isFavorite]);
  return (
    <article className="student-card">
      <div className="profile">
        <img className="avatar" src={avatar} alt={`${name} profile`} width="64" height="64" />
        <p className="student-id">ID / {id}</p>
        <h3>{name}</h3><p>{major}</p>
      </div>
      <div className="card-stats"><StatBadge label="GPA" value={gpa.toFixed(2)} /><StatBadge label="Credits" value={credits} /></div>
      <div className="courses" aria-label="Enrolled courses">{courses.map(course => <CourseTag key={course.courseName} {...course} />)}</div>
      <button type="button" className={`favorite-button ${favorite ? "is-favorite" : ""}`} aria-pressed={favorite} aria-label={`Favorite ${name}`} onClick={() => { const next = !favorite; setFavorite(next); onFavoriteChange(id, next); }}>{favorite ? "★ Favorited" : "☆ Favorite"}</button>
    </article>
  );
}
StudentCard.propTypes = {
  isFavorite: PropTypes.bool, onFavoriteChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired, id: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired, major: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired, credits: PropTypes.number,
  courses: PropTypes.arrayOf(PropTypes.shape({ courseName: PropTypes.string.isRequired, color: PropTypes.string })),
};



