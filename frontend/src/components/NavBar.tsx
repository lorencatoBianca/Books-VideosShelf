import { Link } from 'react-router-dom';

export function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Book&VideoShelf</Link>
      </div>
      <div className="navbar-links" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <Link to="/book/1">Sample Book</Link>
        <Link to="/video/1">Sample Video</Link>
        <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)' }}></div>
        <Link to="/login">Login</Link>
        <Link to="/register" className="primary-btn" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Sign Up</Link>
      </div>
    </nav>
  );
}
