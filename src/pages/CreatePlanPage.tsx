import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPlan } from '../api/planApi';
import ErrorMessage from '../components/ErrorMessage';
import { readApiError } from '../api/axiosClient';

interface FormState {
  productCode: string;
  productName: string;
  plannedQuantity: string;
  plannedDate: string;
}

const initialState: FormState = { productCode: '', productName: '', plannedQuantity: '', plannedDate: '' };

export default function CreatePlanPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const created = await createPlan({
        productCode: form.productCode.trim(),
        productName: form.productName.trim(),
        plannedQuantity: Number(form.plannedQuantity),
        plannedDate: form.plannedDate,
      });
      setSuccess(`Plan #${created.id} created`);
      navigate(`/plans/${created.id}`);
    } catch (err) {
      setError(readApiError(err));
    }
  };

  return (
    <section>
      <h1>Create Plan</h1>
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
        <button type="submit">Create</button>
      </form>
      {success && <p className="success-message">{success}</p>}
      <ErrorMessage message={error} />
    </section>
  );
}
