import { FormEvent, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { addOperation, getOrderById, releaseOrder } from '../api/orderApi';
import { getAuth } from '../api/authStorage';
import type { OperationResponse, OrderResponse } from '../types/order';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

export default function OrderDetailsPage() {
  const { role } = getAuth();
  const { id = '' } = useParams();
  const [order, setOrder] = useState<OrderResponse | null>(null);
  const [operations, setOperations] = useState<OperationResponse[]>([]);
  const [operationName, setOperationName] = useState('');
  const [completedQuantity, setCompletedQuantity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setOrder(await getOrderById(id));
    } catch (err) {
      setError(readApiError(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const handleRelease = async () => {
    if (!order) return;
    try {
      await releaseOrder(order.id);
      setSuccess(`Order #${order.id} released`);
      await load();
    } catch (err) {
      setError(readApiError(err));
    }
  };

  const handleAddOperation = async (event: FormEvent) => {
    event.preventDefault();
    if (!order) return;
    setError(null);
    try {
      const response = await addOperation(order.id, {
        operationName: operationName.trim(),
        completedQuantity: Number(completedQuantity),
      });
      setOperations((prev) => [response, ...prev]);
      setSuccess('Operation added');
      setOperationName('');
      setCompletedQuantity('');
    } catch (err) {
      setError(readApiError(err));
    }
  };

  if (loading) return <Loading />;
  if (!order) return <ErrorMessage message={error || 'Order not found'} />;

  return (
    <section>
      <h1>Order #{order.id}</h1>
      <ErrorMessage message={error} />
      {success && <p className="success-message">{success}</p>}
      <div className="details-grid">
        <p>Plan ID: {order.planId}</p>
        <p>Status: {order.status}</p>
        <p>Started By: {order.startedBy}</p>
        <p>Started At: {order.startedAt || '-'}</p>
        <p>Released By: {order.releasedBy || '-'}</p>
        <p>Released At: {order.releasedAt || '-'}</p>
      </div>

      {role === 'MASTER' && (
        <button type="button" onClick={handleRelease}>
          Release Order
        </button>
      )}

      {role === 'OPERATOR' && (
        <form onSubmit={handleAddOperation} className="form-card">
          <h2>Add Operation</h2>
          <label>
            Operation Name
            <input
              value={operationName}
              onChange={(e) => setOperationName(e.target.value)}
              required
              minLength={2}
              maxLength={120}
              pattern="^[\p{L}0-9 _-]{2,120}$"
            />
          </label>
          <label>
            Completed Quantity
            <input
              type="number"
              value={completedQuantity}
              onChange={(e) => setCompletedQuantity(e.target.value)}
              required
              min={1}
              max={1000000}
            />
          </label>
          <button type="submit">Add Operation</button>
        </form>
      )}

      <h2>Operations</h2>
      {operations.length === 0 ? (
        <p>No operations loaded from backend for this endpoint.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Completed Qty</th>
              <th>Performed By</th>
              <th>Performed At</th>
            </tr>
          </thead>
          <tbody>
            {operations.map((op) => (
              <tr key={op.id}>
                <td>{op.id}</td>
                <td>{op.operationName}</td>
                <td>{op.completedQuantity}</td>
                <td>{op.performedBy}</td>
                <td>{op.performedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
