import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { formatCurrency } from "../utils.js";

// Group transactions by month and keep the latest 6 months
const buildMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const key = new Date(t.date).toISOString().slice(0, 7);
    if (!months[key]) months[key] = { key, income: 0, expense: 0 };
    months[key][t.type] += t.amount;
  });
  return Object.values(months)
    .sort((a, b) => a.key.localeCompare(b.key))
    .slice(-6)
    .map((m) => ({
      ...m,
      month: new Date(`${m.key}-01T00:00:00Z`).toLocaleDateString("en-GB", {
        month: "short",
        year: "2-digit",
        timeZone: "UTC",
      }),
    }));
};

export default function IncomeExpenseChart({ transactions }) {
  const data = buildMonthlyData(transactions);

  if (data.length === 0) return <p className="empty">Add transactions to see the chart.</p>;

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
          <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill="#6366f1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
