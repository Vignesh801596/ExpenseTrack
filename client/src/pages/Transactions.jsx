import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import Filters, { emptyFilters } from "../components/Filters.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import TransactionForm from "../components/TransactionForm.jsx";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";
import {
  fetchTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getErrorMessage,
} from "../services/api.js";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const loadTransactions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTransactions(await fetchTransactions(filters));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Reload when filters change (small delay so typing in search doesn't spam the API)
  useEffect(() => {
    const timer = setTimeout(loadTransactions, 300);
    return () => clearTimeout(timer);
  }, [loadTransactions]);

  const openAdd = () => {
    setEditing(null);
    setFormError("");
    setShowForm(true);
  };

  const openEdit = (transaction) => {
    setEditing(transaction);
    setFormError("");
    setShowForm(true);
  };

  const closeForm = () => setShowForm(false);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setFormError("");
    try {
      if (editing) await updateTransaction(editing._id, payload);
      else await createTransaction(payload);
      setShowForm(false);
      await loadTransactions();
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (transaction) => {
    if (!window.confirm(`Delete "${transaction.title}"?`)) return;
    try {
      await deleteTransaction(transaction._id);
      await loadTransactions();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <>
      <div className="section-head">
        <p className="muted">{transactions.length} transaction(s)</p>
        <button className="btn" onClick={openAdd}>
          <Plus size={18} /> Add Transaction
        </button>
      </div>

      <Filters filters={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />

      <section className="card">
        {loading ? (
          <Loading text="Loading transactions..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadTransactions} />
        ) : (
          <TransactionTable transactions={transactions} onEdit={openEdit} onDelete={handleDelete} />
        )}
      </section>

      {showForm && (
        <TransactionForm
          initial={editing}
          onSubmit={handleSubmit}
          onClose={closeForm}
          saving={saving}
          error={formError}
        />
      )}
    </>
  );
}
