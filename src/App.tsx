import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { getAuth } from './api/authStorage';
import type { UserRole } from './types/auth';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PlansPage from './pages/PlansPage';
import PlanDetailsPage from './pages/PlanDetailsPage';
import CreatePlanPage from './pages/CreatePlanPage';
import EditPlanPage from './pages/EditPlanPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailsPage from './pages/OrderDetailsPage';

function RequireRole({ roles, children }: { roles: UserRole[]; children: JSX.Element }) {
  const { role } = getAuth();
  if (!role || !roles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route
            path="/plans"
            element={
              <RequireRole roles={['PLANNER', 'MASTER']}>
                <PlansPage />
              </RequireRole>
            }
          />
          <Route
            path="/plans/new"
            element={
              <RequireRole roles={['PLANNER']}>
                <CreatePlanPage />
              </RequireRole>
            }
          />
          <Route
            path="/plans/:id"
            element={
              <RequireRole roles={['PLANNER', 'MASTER']}>
                <PlanDetailsPage />
              </RequireRole>
            }
          />
          <Route
            path="/plans/:id/edit"
            element={
              <RequireRole roles={['PLANNER']}>
                <EditPlanPage />
              </RequireRole>
            }
          />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<OrderDetailsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
