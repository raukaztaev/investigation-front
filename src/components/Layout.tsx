import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clearAuth, getAuth } from '../api/authStorage';

export default function Layout() {
  const navigate = useNavigate();
  const auth = getAuth();

  const logout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <header className="header">
        <Link to="/dashboard" className="title">
          Production MVP
        </Link>
        <nav className="nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          {(auth.role === 'PLANNER' || auth.role === 'MASTER') && <NavLink to="/plans">Plans</NavLink>}
          <NavLink to="/orders">Orders</NavLink>
          {auth.role === 'PLANNER' && <NavLink to="/plans/new">Create Plan</NavLink>}
        </nav>
        <button onClick={logout} className="secondary-btn" type="button">
          Logout
        </button>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
