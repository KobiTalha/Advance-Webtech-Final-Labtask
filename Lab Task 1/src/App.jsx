import DashboardHeader from './components/DashboardHeader';
export default function App() {
  return <div className="dashboard"><main id="overview"><DashboardHeader /><section id="students" aria-labelledby="students-heading"><h2 id="students-heading">Student directory</h2><div className="student-grid" /></section></main><footer>Campus / Student success, together.</footer></div>;
}

