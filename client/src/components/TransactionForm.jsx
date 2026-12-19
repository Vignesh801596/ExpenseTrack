import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES, toInputDate, todayInput } from "../utils.js";

const emptyForm = () => ({
  title: "",
  amount: "",
  type: "expense",
  category: CATEGORIES[3],
  date: todayInput(),
  description: "",
});

// Modal form used for both adding and editing (pass `initial` to edit)
export default function TransactionForm({ initial, onSubmit, onClose, saving, error }) {
  const [form, setForm] = useState(
    initial ? { ...initial, amount: String(initial.amount), date: toInputDate(initial.date) } : emptyForm()
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
      description: (form.description || "").trim(),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal card" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="modal-header">
          <h2>{initial ? "Edit Transaction" : "Add Transaction"}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {error && <div className="form-error">{error}</div>}

        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} maxLength={100} required />
        </label>

        <div className="form-row">
          <label>
            Amount (₹)
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Type
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>
        </div>

        <div className="form-row">
          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input name="date" type="date" value={form.date} onChange={handleChange} required />
          </label>
        </div>

        <label>
          Description (optional)
          <textarea
            name="description"
            rows={3}
            maxLength={500}
            value={form.description || ""}
            onChange={handleChange}
          />
        </label>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn" disabled={saving}>
            {saving ? "Saving..." : initial ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
