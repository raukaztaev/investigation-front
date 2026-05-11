import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPlans } from '../api/planApi';
import { startOrder } from '../api/orderApi';
import { getAuth } from '../api/authStorage';
import type { PlanResponse } from '../types/plan';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

export default function PlansPage() {
  const { role } = getAuth();
  const [plans, setPlans] = useState<PlanResponse[]>([]);
  const [page, setPage] = useState(0);
  const [size] = useState(20);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setPlans(await getPlans(page, size));
    } catch (err) {
      setError(readApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page]);

  const handleStart = async (planId: number) => {
    setError(null);
    setSuccess(null);
    try {
      await startOrder(planId);
      setSuccess(`Order started from plan #${planId}`);
    } catch (err) {
      setError(readApiError(err));
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <h1>Plans</h1>
      <ErrorMessage message={error} />
      {success && <p className="success-message">{success}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Code</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan) => (
            <tr key={plan.id}>
              <td>{plan.id}</td>
              <td>{plan.productCode}</td>
              <td>{plan.productName}</td>
              <td>{plan.plannedQuantity}</td>
              <td>{plan.plannedDate}</td>
              <td>{plan.status}</td>
              <td className="actions">
                <Link to={`/plans/${plan.id}`}>View details</Link>
                {role === 'MASTER' && (
                  <button type="button" onClick={() => handleStart(plan.id)}>
                    Start Order
                  </button>
                )}
                {role === 'PLANNER' && <Link to={`/plans/${plan.id}/edit`}>Edit</Link>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pager">
        <button type="button" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
          Previous
        </button>
        <span>Page {page + 1}</span>
        <button type="button" onClick={() => setPage((p) => p + 1)} disabled={plans.length < size}>
          Next
        </button>
      </div>
    </section>
  );
}
