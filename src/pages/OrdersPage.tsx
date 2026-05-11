import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders, releaseOrder } from '../api/orderApi';
import { getAuth } from '../api/authStorage';
import type { OrderResponse } from '../types/order';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

export default function OrdersPage() {
  const { role } = getAuth();
  const [orders, setOrders] = useState<OrderResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setOrders(await getOrders());
    } catch (err) {
      setError(readApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleRelease = async (orderId: number) => {
    setError(null);
    setSuccess(null);
    try {
      await releaseOrder(orderId);
      setSuccess(`Order #${orderId} released`);
      await load();
    } catch (err) {
      setError(readApiError(err));
    }
  };

  if (loading) return <Loading />;

  return (
    <section>
      <h1>Orders</h1>
      <ErrorMessage message={error} />
      {success && <p className="success-message">{success}</p>}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Plan ID</th>
            <th>Status</th>
            <th>Started By</th>
            <th>Started At</th>
            <th>Released At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.planId}</td>
              <td>{order.status}</td>
              <td>{order.startedBy}</td>
              <td>{order.startedAt || '-'}</td>
              <td>{order.releasedAt || '-'}</td>
              <td className="actions">
                <Link to={`/orders/${order.id}`}>View details</Link>
                {role === 'MASTER' && (
                  <button type="button" onClick={() => handleRelease(order.id)}>
                    Release Order
                  </button>
                )}
                {role === 'OPERATOR' && <Link to={`/orders/${order.id}`}>Add Operation</Link>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
