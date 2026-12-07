import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { StudentContext } from '../context/StudentContext';
export default function DashboardHeader() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { favorites } = useContext(StudentContext);
  const favoriteCount = Object.values(favorites).filter(Boolean).length;
  return <header className="dashboard-header"><a className="brand" href="#overview">Campus<span>Student workspace</span></a><div><h1>Student Dashboard</h1><p>A little clarity. A brighter academic journey.</p></div><nav aria-label="Dashboard navigation"><a href="#overview">Overview</a><a href="#students">Students</a><a href="#about">About</a></nav><span className="favorite-count" aria-live="polite">Favorites: {favoriteCount}</span><button type="button" onClick={toggleTheme} aria-pressed={theme === "dark"} aria-label="Toggle dark theme">{theme === "light" ? "Dark mode" : "Light mode"}</button></header>;
}

DashboardHeader.propTypes = {};



