import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();

  return (
    <>
      <header className="header">
        <div className="container header-content">
          <Link to="/" className="logo">StudyFinder</Link>
          <nav className="nav-links">
            {user ? (
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <h1>Find Your Study Group</h1>
          <p>Connect with fellow students, collaborate on courses, and ace your studies together.</p>
          <div className="hero-buttons">
            {user ? (
              <Link to="/dashboard" className="btn btn-accent">Go to Dashboard</Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-accent">Join Now</Link>
                <Link to="/login" className="btn btn-secondary">Login</Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>How It Works</h2>
          <div className="features-grid">
            <div className="card feature-card">
              <div className="feature-icon">&#128269;</div>
              <h3>Discover Groups</h3>
              <p>Browse and search study groups for your courses. Find peers learning the same material.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">&#128101;</div>
              <h3>Join or Create</h3>
              <p>Join existing groups or create your own. Invite others to collaborate with you.</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">&#128197;</div>
              <h3>Schedule Sessions</h3>
              <p>Organize study sessions with your group. Set dates, times, and locations.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Student Study Group Finder. Uganda Christian University.</p>
        </div>
      </footer>
    </>
  );
}