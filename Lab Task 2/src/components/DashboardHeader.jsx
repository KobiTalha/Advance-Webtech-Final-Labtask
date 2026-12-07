export default function DashboardHeader() {
  return <header className="dashboard-header"><a className="brand" href="#overview">Campus<span>Student workspace</span></a><div><h1>Student Dashboard</h1><p>A little clarity. A brighter academic journey.</p></div><nav aria-label="Dashboard navigation"><a href="#overview">Overview</a><a href="#students">Students</a><a href="#about">About</a></nav></header>;
}

DashboardHeader.propTypes = {};
