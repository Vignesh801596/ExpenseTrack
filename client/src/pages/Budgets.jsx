import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";
import { createBudget, deleteBudget, fetchBudgets, fetchTransactions, getErrorMessage, updateBudget } from "../services/api.js";
import { CATEGORIES, formatCurrency, todayInput } from "../utils.js";

const expenseCategories = CATEGORIES.filter((category) => !["Salary", "Freelance", "Investments"].includes(category));
const newLimit = () => ({ category: expenseCategories[0], amount: "" });
const monthEnd = (month) => new Date(Date.UTC(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0)).toISOString().slice(0, 10);

export default function Budgets() {
  const [month, setMonth] = useState(todayInput().slice(0, 7));
  const [budget, setBudget] = useState(null);
  const [spending, setSpending] = useState({});
  const [limits, setLimits] = useState([newLimit()]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const startDate = `${month}-01`;
      const [budgets, transactions] = await Promise.all([
        fetchBudgets({ month }),
        fetchTransactions({ type: "expense", startDate, endDate: monthEnd(month) }),
      ]);
      const selectedBudget = budgets[0] || null;
      setBudget(selectedBudget);
      setLimits(selectedBudget ? selectedBudget.categoryLimits.map((limit) => ({ ...limit })) : [newLimit()]);
      setSpending(transactions.reduce((totals, transaction) => {
        totals[transaction.category] = (totals[transaction.category] || 0) + transaction.amount;
        return totals;
      }, {}));
    } catch (err) {
      setBudget(null);
      setSpending({});
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [month]);

  useEffect(() => { loadData(); }, [loadData]);

  const usedCategories = useMemo(() => limits.map((limit) => limit.category), [limits]);
  const updateLimit = (index, key, value) => {
    setLimits((current) => current.map((limit, row) => row === index ? { ...limit, [key]: value } : limit));
  };
  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      const payload = {
        month,
        categoryLimits: limits.map((limit) => ({ category: limit.category, amount: Number(limit.amount) })),
      };
      if (payload.categoryLimits.some((limit) => !Number.isFinite(limit.amount) || limit.amount <= 0)) {
        setFormError("Enter a spending limit greater than zero for every category.");
        return;
      }
      if (budget) await updateBudget(budget._id, payload);
      else await createBudget(payload);
      await loadData();
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };
  const remove = async () => {
    if (!budget || !window.confirm(`Delete the budget for ${month}?`)) return;
    try {
      await deleteBudget(budget._id);
      await loadData();
    } catch (err) {
      setFormError(getErrorMessage(err));
    }
  };

  return (
    <>
      <div className="page-intro section-head">
        <div>
          <h2>Monthly budgets</h2>
          <p className="muted">Set category limits and keep spending on track.</p>
        </div>
        <label className="inline-field">Budget month <input type="month" value={month} onChange={(event) => { if (event.target.value) setMonth(event.target.value); }} /></label>
      </div>
      {loading ? <Loading text="Loading budget..." /> : error ? <ErrorMessage message={error} onRetry={loadData} /> : (
        <section className="card">
          <div className="section-head">
            <div>
              <h2 className="section-title">{budget ? "Manage category limits" : "Create your monthly budget"}</h2>
              <p className="muted small">Actuals are calculated from your expense transactions for this month.</p>
            </div>
            {budget && <button className="btn btn-outline btn-danger" onClick={remove}><Trash2 size={16} /> Delete budget</button>}
          </div>
          {formError && <p className="form-error">{formError}</p>}
          <form onSubmit={save} className="budget-form">
            <div className="budget-limit-list">
              {limits.map((limit, index) => {
                const actual = spending[limit.category] || 0;
                const amount = Number(limit.amount) || 0;
                const percent = amount ? Math.min((actual / amount) * 100, 100) : 0;
                const exceeded = amount > 0 && actual > amount;
                const options = [...new Set([limit.category, ...expenseCategories.filter((category) => !usedCategories.includes(category))])];
                return (
                  <div className="budget-limit" key={`${index}-${limit.category}`}>
                    <div className="budget-limit-fields">
                      <label>Category
                        <select value={limit.category} onChange={(event) => updateLimit(index, "category", event.target.value)}>
                          {options.map((category) => <option key={category}>{category}</option>)}
                        </select>
                      </label>
                      <label>Monthly limit (₹)
                        <input type="number" min="0.01" step="0.01" value={limit.amount} onChange={(event) => updateLimit(index, "amount", event.target.value)} required />
                      </label>
                      <button type="button" className="icon-btn danger" aria-label={`Remove ${limit.category} limit`} onClick={() => setLimits((current) => current.filter((_, row) => row !== index))}><Trash2 size={18} /></button>
                    </div>
                    {budget && (
                      <div className="budget-progress">
                        <div className="section-head"><span>{formatCurrency(actual)} spent</span><span className={exceeded ? "text-danger" : "muted"}>{exceeded ? `${formatCurrency(actual - amount)} over budget` : `${formatCurrency(Math.max(amount - actual, 0))} remaining`}</span></div>
                        <div className="progress-track"><div className={`progress-fill ${exceeded ? "progress-over" : ""}`} style={{ width: `${percent}%` }} /></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="section-head form-actions">
              <button type="button" className="btn btn-outline" onClick={() => setLimits((current) => [...current, { category: expenseCategories.find((category) => !current.some((limit) => limit.category === category)) || expenseCategories[0], amount: "" }])} disabled={limits.length >= expenseCategories.length || usedCategories.length >= expenseCategories.length}><Plus size={16} /> Add category</button>
              <button type="submit" className="btn" disabled={saving || limits.length === 0}>{saving ? "Saving..." : budget ? "Save changes" : "Create budget"}</button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
