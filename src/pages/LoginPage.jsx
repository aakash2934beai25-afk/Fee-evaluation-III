import { useState, memo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const LoginPage = memo(({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    onLogin(email.trim());
    navigate(from, { replace: true });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto' }}>
      <div className="card">
        <div className="card-header" style={{ justifyContent: 'center' }}>
          <h2 className="card-title" style={{ fontSize: '1.25rem' }}>Account Authentication</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="login-email" className="form-label">
  Corporate Email / User ID
</label>
            <input 
              type="email" 
              className="form-input" 
              placeholder="e.g. user1@company.com"
              value={email}
              id="login-email"
              onChange={e => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group">
            <label htmlFor="login-password" className="form-label">
  Password
</label>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Enter password..."
              id="login-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>Sign In / Switch User</button>
        </form>
      </div>
    </div>
  );
});