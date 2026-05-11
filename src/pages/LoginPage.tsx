import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { login } from '../api/authApi';
import { saveAuth, getAuth } from '../api/authStorage';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

export default function LoginPage() {
  const navigate = useNavigate();
  const { token } = getAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (token) return <Navigate to="/dashboard" replace />;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const response = await login({ username, password });
      saveAuth(response.accessToken, response.role, response.username);
      navigate('/dashboard');
    } catch (err) {
      setError(readApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <form onSubmit={onSubmit} className="form-card">
        <h1>Login</h1>
        <label>
          Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        <button type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Login'}
        </button>
        <ErrorMessage message={error} />
      </form>
    </div>
  );
}
