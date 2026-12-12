import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '64px 24px', margin: '40px auto', maxWidth: '560px' }}>
      <h1 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '8px' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '12px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '28px', lineHeight: 1.6 }}>
        The route you requested does not exist or has been relocated within the telemetry network.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to Home Page
      </Link>
    </div>
  );
}