import { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Target, Trash2, X } from "lucide-react";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";
import { addGoalContribution, createGoal, deleteGoal, fetchGoals, getErrorMessage, updateGoal } from "../services/api.js";
import { formatCurrency, toInputDate, todayInput } from "../utils.js";

const emptyGoal = () => ({ name: "", targetAmount: "", targetDate: "" });

export default function SavingsGoals() {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyGoal());
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [actionError, setActionError] = useState("");
  const [contributions, setContributions] = useState({});

  const loadGoals = useCallback(async () => {
    setLoading(true);
    setError("");
    try { setGoals(await fetchGoals()); }
    catch (err) { setGoals([]); setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadGoals(); }, [loadGoals]);
  const openNew = () => {
    setEditing(null);
    setForm(emptyGoal());
    setFormError("");
    setShowForm(true);
  };
  const openEdit = (goal) => {
    setEditing(goal);
    setForm({ name: goal.name, targetAmount: String(goal.targetAmount), targetDate: toInputDate(goal.targetDate) });
    setFormError("");
    setShowForm(true);
  };
  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      const payload = { name: form.name.trim(), targetAmount: Number(form.targetAmount), targetDate: form.targetDate };
      if (editing) await updateGoal(editing._id, payload);
      else await createGoal(payload);
      setShowForm(false);
      await loadGoals();
    } catch (err) { setFormError(getErrorMessage(err)); }
    finally { setSaving(false); }
  };
  const contribute = async (goal) => {
    const amount = Number(contributions[goal._id]);
    if (!Number.isFinite(amount) || amount <= 0) {
      setActionError("Enter a contribution greater than zero.");
      return;
    }
    try {
      setActionError("");
      await addGoalContribution(goal._id, amount);
      setContributions((current) => ({ ...current, [goal._id]: "" }));
      await loadGoals();
    } catch (err) { setActionError(getErrorMessage(err)); }
  };
  const remove = async (goal) => {
    if (!window.confirm(`Delete the savings goal "${goal.name}"?`)) return;
    try { await deleteGoal(goal._id); await loadGoals(); }
    catch (err) { setActionError(getErrorMessage(err)); }
  };

  return (
    <>
      <div className="page-intro section-head">
        <div><h2>Make room for what matters</h2><p className="muted">Track your progress with personal savings goals.</p></div>
        <button className="btn" onClick={openNew}><Plus size={18} /> New goal</button>
      </div>
      {actionError && <p className="form-error" role="alert">{actionError}</p>}
      {loading ? <Loading text="Loading savings goals..." /> : error ? <ErrorMessage message={error} onRetry={loadGoals} /> : goals.length === 0 ? (
        <section className="card empty"><Target size={34} /><p>No savings goals yet. Create one to start tracking your progress.</p></section>
      ) : (
        <div className="goal-grid">
          {goals.map((goal) => {
            const progress = goal.targetAmount ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
            const remaining = Math.max(goal.targetAmount - goal.currentAmount, 0);
            return (
              <article className="card goal-card" key={goal._id}>
                <div className="section-head">
                  <div className="goal-title"><span className="goal-icon"><Target size={19} /></span><div><h2>{goal.name}</h2><p className="muted small">Target date {new Date(goal.targetDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}</p></div></div>
                  <div className="actions">
                    <button className="icon-btn" onClick={() => openEdit(goal)} aria-label={`Edit ${goal.name}`}><Pencil size={17} /></button>
                    <button className="icon-btn danger" onClick={() => remove(goal)} aria-label={`Delete ${goal.name}`}><Trash2 size={17} /></button>
                  </div>
                </div>
                <div className="goal-amounts"><strong>{formatCurrency(goal.currentAmount)}</strong><span>of {formatCurrency(goal.targetAmount)}</span></div>
                <div className="section-head muted small"><span>{Math.round(progress)}% complete</span><span>{formatCurrency(remaining)} remaining</span></div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                <div className="contribution-form">
                  <input aria-label={`Contribution to ${goal.name}`} type="number" min="0.01" step="0.01" placeholder="Contribution amount" value={contributions[goal._id] || ""} onChange={(event) => setContributions((current) => ({ ...current, [goal._id]: event.target.value }))} />
                  <button className="btn btn-small" onClick={() => contribute(goal)}>Add</button>
                </div>
              </article>
            );
          })}
        </div>
      )}
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="modal card" onSubmit={submit} onClick={(event) => event.stopPropagation()}>
            <div className="modal-header"><h2>{editing ? "Edit savings goal" : "Create savings goal"}</h2><button type="button" className="icon-btn" onClick={() => setShowForm(false)} aria-label="Close"><X size={20} /></button></div>
            {formError && <p className="form-error">{formError}</p>}
            <label>Goal name<input maxLength="100" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
            <div className="form-row">
              <label>Target amount (₹)<input type="number" min="0.01" step="0.01" required value={form.targetAmount} onChange={(event) => setForm({ ...form, targetAmount: event.target.value })} /></label>
              <label>Target date<input type="date" min={editing ? undefined : todayInput()} required value={form.targetDate} onChange={(event) => setForm({ ...form, targetDate: event.target.value })} /></label>
            </div>
            <div className="modal-footer"><button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button><button className="btn" disabled={saving}>{saving ? "Saving..." : editing ? "Save changes" : "Create goal"}</button></div>
          </form>
        </div>
      )}
    </>
  );
}
