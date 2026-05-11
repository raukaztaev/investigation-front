import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getPlanById } from '../api/planApi';
import { startOrder } from '../api/orderApi';
import type { PlanResponse } from '../types/plan';
import { getAuth } from '../api/authStorage';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

export default function PlanDetailsPage() {
  const { role } = getAuth();
  const { id = '' } = useParams();
  const [plan, setPlan] = useState<PlanResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      setError(null);
      try {
        setPlan(await getPlanById(id));
      } catch (err) {
        setError(readApiError(err));
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  const handleStart = async () => {
    if (!plan) return;
    try {
      await startOrder(plan.id);
      setSuccess(`Order started from plan #${plan.id}`);
    } catch (err) {
      setError(readApiError(err));
    }
  };

  if (loading) return <Loading />;
  if (!plan) return <ErrorMessage message={error || 'Plan not found'} />;

  return (
    <section>
      <h1>Plan #{plan.id}</h1>
      <ErrorMessage message={error} />
      {success && <p className="success-message">{success}</p>}
      <div className="details-grid">
        <p>Product Code: {plan.productCode}</p>
        <p>Product Name: {plan.productName}</p>
        <p>Planned Quantity: {plan.plannedQuantity}</p>
        <p>Planned Date: {plan.plannedDate}</p>
        <p>Status: {plan.status}</p>
        <p>Created By: {plan.createdBy}</p>
        <p>Updated By: {plan.updatedBy}</p>
        <p>Created At: {plan.createdAt}</p>
        <p>Updated At: {plan.updatedAt}</p>
      </div>
      <div className="actions">
        {role === 'MASTER' && (
          <button type="button" onClick={handleStart}>
            Start Order
          </button>
        )}
        {role === 'PLANNER' && <Link to={`/plans/${plan.id}/edit`}>Edit Plan</Link>}
      </div>
    </section>
  );
}
