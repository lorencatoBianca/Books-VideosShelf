import { Link } from 'react-router-dom';

export function RegisterPage() {
  return (
    <div className="page-container fade-in" style={{ maxWidth: '500px', marginTop: '5rem' }}>
      <div className="glassmorphism" style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Create Account</h1>
        <p className="subtitle" style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>Join Book&VideoShelf today</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" className="auth-input" />
          <input type="email" placeholder="Email Address" className="auth-input" />
          <input type="password" placeholder="Password" className="auth-input" />
          <button type="submit" className="primary-btn" style={{ marginTop: '1rem' }}>Sign Up</button>
        </form>
        <p style={{ marginTop: '2rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--secondary-color)', textDecoration: 'none', fontWeight: 600 }}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
