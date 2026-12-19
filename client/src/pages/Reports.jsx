import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import IncomeExpenseChart from "../components/IncomeExpenseChart.jsx";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";
import { fetchTransactions, getErrorMessage } from "../services/api.js";
import { formatCurrency, todayInput } from "../utils.js";

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));

export default function Reports() {
  const [dates, setDates] = useState({ startDate: `${todayInput().slice(0, 7)}-01`, endDate: todayInput() });
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReport = useCallback(async () => {
    setLoading(true);
    setError("");
    try { setTransactions(await fetchTransactions(dates)); }
    catch (err) { setTransactions([]); setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }, [dates]);
  useEffect(() => { loadReport(); }, [loadReport]);

  const monthly = useMemo(() => {
    const groups = {};
    transactions.forEach((transaction) => {
      const key = new Date(transaction.date).toISOString().slice(0, 7);
      if (!groups[key]) groups[key] = { month: key, income: 0, expense: 0 };
      groups[key][transaction.type] += transaction.amount;
    });
    return Object.values(groups).sort((a, b) => a.month.localeCompare(b.month));
  }, [transactions]);
  const categories = useMemo(() => {
    const groups = {};
    transactions.filter((transaction) => transaction.type === "expense").forEach((transaction) => {
      groups[transaction.category] = (groups[transaction.category] || 0) + transaction.amount;
    });
    return Object.entries(groups).map(([category, amount]) => ({ category, amount })).sort((a, b) => b.amount - a.amount);
  }, [transactions]);
  const totals = useMemo(() => transactions.reduce((sum, transaction) => {
    sum[transaction.type] += transaction.amount;
    return sum;
  }, { income: 0, expense: 0 }), [transactions]);

  const exportExcel = () => {
    const rows = [
      ["Monthly report", `${dates.startDate} to ${dates.endDate}`],
      ["Month", "Income", "Expenses", "Net"],
      ...monthly.map((item) => [item.month, item.income, item.expense, item.income - item.expense]),
      [],
      ["Expense category", "Total"],
      ...categories.map((item) => [item.category, item.amount]),
    ];
    const html = `<html><head><meta charset="utf-8"></head><body><table>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell === undefined ? "" : cell)}</td>`).join("")}</tr>`).join("")}</table></body></html>`;
    const blob = new Blob([`\uFEFF${html}`], { type: "application/vnd.ms-excel;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `expense-report-${dates.startDate}-to-${dates.endDate}.xls`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exportPdf = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setError("The report window was blocked. Allow pop-ups to print or save this report as a PDF.");
      return;
    }
    const monthlyRows = monthly.map((item) => `<tr><td>${escapeHtml(item.month)}</td><td>${formatCurrency(item.income)}</td><td>${formatCurrency(item.expense)}</td><td>${formatCurrency(item.income - item.expense)}</td></tr>`).join("");
    const categoryRows = categories.map((item) => `<tr><td>${escapeHtml(item.category)}</td><td>${formatCurrency(item.amount)}</td></tr>`).join("");
    printWindow.document.write(`<html><head><title>ExpenseTrack report</title><style>body{font:14px Arial,sans-serif;color:#17283f;margin:36px}h1{color:#19365f}h2{margin-top:32px}table{width:100%;border-collapse:collapse;margin-top:12px}th,td{text-align:left;padding:9px;border-bottom:1px solid #dce3ed}th{background:#f2f5f9}.totals{display:flex;gap:32px;margin:22px 0}@media print{body{margin:18mm}}</style></head><body><h1>Personal finance report</h1><p>${escapeHtml(dates.startDate)} to ${escapeHtml(dates.endDate)}</p><div class="totals"><span>Income: ${formatCurrency(totals.income)}</span><span>Expenses: ${formatCurrency(totals.expense)}</span><span>Net: ${formatCurrency(totals.income - totals.expense)}</span></div><h2>Monthly income and expenses</h2><table><thead><tr><th>Month</th><th>Income</th><th>Expenses</th><th>Net</th></tr></thead><tbody>${monthlyRows || "<tr><td colspan='4'>No transactions in this date range</td></tr>"}</tbody></table><h2>Expenses by category</h2><table><thead><tr><th>Category</th><th>Total</th></tr></thead><tbody>${categoryRows || "<tr><td colspan='2'>No expenses in this date range</td></tr>"}</tbody></table></body></html>`);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <>
      <div className="page-intro section-head">
        <div><h2>Understand your finances</h2><p className="muted">Analyze transaction history and export a report.</p></div>
        <div className="export-actions"><button className="btn btn-outline" onClick={exportExcel} disabled={loading || Boolean(error)}><Download size={17} /> Excel</button><button className="btn" onClick={exportPdf} disabled={loading || Boolean(error)}><FileText size={17} /> PDF / Print</button></div>
      </div>
      <section className="card filters report-filters">
        <label className="date-filter">From <input type="date" max={dates.endDate} value={dates.startDate} onChange={(event) => setDates((current) => ({ ...current, startDate: event.target.value }))} /></label>
        <label className="date-filter">To <input type="date" min={dates.startDate} value={dates.endDate} onChange={(event) => setDates((current) => ({ ...current, endDate: event.target.value }))} /></label>
        <span className="muted small">{transactions.length} transactions included</span>
      </section>
      {loading ? <Loading text="Building report..." /> : error ? <ErrorMessage message={error} onRetry={loadReport} /> : (
        <>
          <div className="summary-grid report-summary">
            <div className="card"><p className="muted">Income</p><h2 className="amount-income">{formatCurrency(totals.income)}</h2></div>
            <div className="card"><p className="muted">Expenses</p><h2 className="amount-expense">{formatCurrency(totals.expense)}</h2></div>
            <div className="card"><p className="muted">Net cash flow</p><h2>{formatCurrency(totals.income - totals.expense)}</h2></div>
          </div>
          <section className="card"><h2 className="section-title">Monthly income vs expenses</h2><IncomeExpenseChart transactions={transactions} /></section>
          <section className="card">
            <h2 className="section-title">Expense breakdown by category</h2>
            {categories.length ? <div className="table-wrap"><table><thead><tr><th>Category</th><th className="right">Total spent</th><th className="right">Share</th></tr></thead><tbody>{categories.map((item) => <tr key={item.category}><td>{item.category}</td><td className="right">{formatCurrency(item.amount)}</td><td className="right">{totals.expense ? `${Math.round(item.amount / totals.expense * 100)}%` : "0%"}</td></tr>)}</tbody></table></div> : <p className="empty">No expenses in this date range.</p>}
          </section>
          <section className="card">
            <h2 className="section-title">Monthly summary</h2>
            {monthly.length ? <div className="table-wrap"><table><thead><tr><th>Month</th><th className="right">Income</th><th className="right">Expenses</th><th className="right">Net</th></tr></thead><tbody>{monthly.map((item) => <tr key={item.month}><td>{new Date(`${item.month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" })}</td><td className="right amount-income">{formatCurrency(item.income)}</td><td className="right amount-expense">{formatCurrency(item.expense)}</td><td className="right">{formatCurrency(item.income - item.expense)}</td></tr>)}</tbody></table></div> : <p className="empty">No transactions in this date range.</p>}
          </section>
        </>
      )}
    </>
  );
}
