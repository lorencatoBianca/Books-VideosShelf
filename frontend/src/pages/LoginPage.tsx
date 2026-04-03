import { Link } from 'react-router-dom';

export function LoginPage() {
  return (
    <div className="page-container fade-in" style={{ maxWidth: '500px', marginTop: '5rem' }}>
      <div className="glassmorphism" style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Welcome Back</h1>
        <p className="subtitle" style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>Please enter your details</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Email Address" className="auth-input" />
          <input type="password" placeholder="Password" className="auth-input" />
          <button type="submit" className="primary-btn" style={{ marginTop: '1rem' }}>Log In</button>
        </form>
        <p>Enter by Google</p>
        <p style={{ marginTop: '2rem' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--secondary-color)', textDecoration: 'none', fontWeight: 600 }}>Sign up</Link>
        </p>
      </div>
    </div>
  );
}
