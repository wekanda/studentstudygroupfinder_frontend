import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Header({ user: propUser }) {
  const { user: contextUser, logout } = useAuth();
  const user = propUser || contextUser;

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">StudyFinder</Link>
        <nav className="nav-links">
          <Link to="/groups" className="nav-link">Browse Groups</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <button onClick={logout} className="btn btn-ghost btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}