import { Link } from 'react-router-dom';
import { getAuth } from '../api/authStorage';

export default function DashboardPage() {
  const { role, username } = getAuth();
  return (
    <section>
      <h1>Dashboard</h1>
      <p>Current user: {username ?? 'Unknown'}</p>
      <p>Current role: {role ?? 'Unknown'}</p>
      <div className="quick-links">
        {(role === 'PLANNER' || role === 'MASTER') && <Link to="/plans">Plans</Link>}
        <Link to="/orders">Orders</Link>
        {role === 'PLANNER' && <Link to="/plans/new">Create Plan</Link>}
      </div>
    </section>
  );
}
