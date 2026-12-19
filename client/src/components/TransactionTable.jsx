import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency, formatDate } from "../utils.js";

// onEdit / onDelete are optional: without them the table is read-only
export default function TransactionTable({ transactions, onEdit, onDelete }) {
  const showActions = Boolean(onEdit || onDelete);

  if (transactions.length === 0) {
    return <p className="empty">No transactions found.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Type</th>
            <th className="right">Amount</th>
            {showActions && <th className="right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id}>
              <td>
                <strong>{t.title}</strong>
                {t.description && <div className="muted small">{t.description}</div>}
              </td>
              <td>{t.category}</td>
              <td>{formatDate(t.date)}</td>
              <td>
                <span className={`badge badge-${t.type}`}>{t.type}</span>
              </td>
              <td className={`right amount-${t.type}`}>
                {t.type === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </td>
              {showActions && (
                <td className="right actions">
                  {onEdit && (
                    <button className="icon-btn" title="Edit" onClick={() => onEdit(t)}>
                      <Pencil size={16} />
                    </button>
                  )}
                  {onDelete && (
                    <button className="icon-btn danger" title="Delete" onClick={() => onDelete(t)}>
                      <Trash2 size={16} />
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
