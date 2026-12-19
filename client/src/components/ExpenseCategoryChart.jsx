import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { formatCurrency } from "../utils.js";

const COLORS = ["#294f87", "#416fae", "#6a91c4", "#91aed3", "#b2c7df", "#d0dceb", "#4d9c8b", "#d2a44c"];

export default function ExpenseCategoryChart({ transactions }) {
  const totals = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((groups, transaction) => {
      groups[transaction.category] = (groups[transaction.category] || 0) + transaction.amount;
      return groups;
    }, {});
  const data = Object.entries(totals).map(([name, value]) => ({ name, value }));

  if (!data.length) return <p className="empty">Add expenses this month to see the breakdown.</p>;

  return (
    <div className="chart-box">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={62} outerRadius={100} paddingAngle={2}>
            {data.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
          </Pie>
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
