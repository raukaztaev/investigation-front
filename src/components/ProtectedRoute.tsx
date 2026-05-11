import { Navigate, Outlet } from 'react-router-dom';
import { getAuth } from '../api/authStorage';

export default function ProtectedRoute() {
  const { token } = getAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
