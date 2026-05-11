import { FormEvent, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPlanById, updatePlan } from '../api/planApi';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

interface FormState {
  productCode: string;
  productName: string;
  plannedQuantity: string;
  plannedDate: string;
}

export default function EditPlanPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const run = async () => {
      setLoading(true);
      try {
        const plan = await getPlanById(id);
        setForm({
          productCode: plan.productCode,
          productName: plan.productName,
          plannedQuantity: String(plan.plannedQuantity),
          plannedDate: plan.plannedDate,
        });
      } catch (err) {
        setError(readApiError(err));
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form) return;
    try {
      await updatePlan(id, {
        productCode: form.productCode.trim(),
        productName: form.productName.trim(),
        plannedQuantity: Number(form.plannedQuantity),
        plannedDate: form.plannedDate,
      });
      navigate(`/plans/${id}`);
    } catch (err) {
      setError(readApiError(err));
    }
  };

  if (loading) return <Loading />;
  if (!form) return <ErrorMessage message={error || 'Plan not found'} />;

  return (
    <section>
      <h1>Edit Plan</h1>
      <form onSubmit={onSubmit} className="form-card">
        <label>
          Product Code
          <input
            value={form.productCode}
            onChange={(e) => setForm({ ...form, productCode: e.target.value.toUpperCase() })}
            required
            minLength={3}
            maxLength={32}
            pattern="^[A-Z0-9_-]{2,32}$"
          />
        </label>
        <label>
          Product Name
          <input
            value={form.productName}
            onChange={(e) => setForm({ ...form, productName: e.target.value })}
            required
            minLength={3}
            maxLength={120}
          />
        </label>
        <label>
          Planned Quantity
          <input
            type="number"
            value={form.plannedQuantity}
            onChange={(e) => setForm({ ...form, plannedQuantity: e.target.value })}
            required
            min={1}
            max={100000}
          />
        </label>
        <label>
          Planned Date
          <input
            type="date"
            value={form.plannedDate}
            onChange={(e) => setForm({ ...form, plannedDate: e.target.value })}
            required
          />
        </label>
        <button type="submit">Update</button>
      </form>
      <ErrorMessage message={error} />
    </section>
  );
}
