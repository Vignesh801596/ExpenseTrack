import { formatCurrency } from "../utils.js";

export default function SummaryCard({ title, amount, icon: Icon, tone }) {
  return (
    <div className="card summary-card">
      <div className={`summary-icon tone-${tone}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="muted">{title}</p>
        <h2>{formatCurrency(amount)}</h2>
      </div>
    </div>
  );
}
