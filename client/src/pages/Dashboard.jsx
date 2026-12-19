import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import SummaryCard from "../components/SummaryCard.jsx";
import IncomeExpenseChart from "../components/IncomeExpenseChart.jsx";
import ExpenseCategoryChart from "../components/ExpenseCategoryChart.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import { Loading, ErrorMessage } from "../components/StatusMessage.jsx";
import { fetchBudgets, fetchTransactions, getErrorMessage } from "../services/api.js";
import { todayInput } from "../utils.js";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs every time the dashboard opens, so stats are fresh after any CRUD change
  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const month = todayInput().slice(0, 7);
      const [transactionData, budgetData] = await Promise.all([
        fetchTransactions(),
        fetchBudgets({ month }),
      ]);
      setTransactions(transactionData);
      setBudgets(budgetData);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const month = todayInput().slice(0, 7);
  const monthTransactions = transactions.filter((transaction) => new Date(transaction.date).toISOString().slice(0, 7) === month);
  const monthlyIncome = monthTransactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpense = monthTransactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const spentByCategory = monthTransactions.filter((t) => t.type === "expense").reduce((totals, transaction) => {
    totals[transaction.category] = (totals[transaction.category] || 0) + transaction.amount;
    return totals;
  }, {});
  const monthBudget = budgets[0];
  const exceededCount = monthBudget
    ? monthBudget.categoryLimits.filter((limit) => (spentByCategory[limit.category] || 0) > limit.amount).length
    : 0;

  if (loading) return <Loading text="Loading dashboard..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadData} />;

  return (
    <>
      <div className="summary-grid">
        <SummaryCard title="Total Balance" amount={totalIncome - totalExpense} icon={Wallet} tone="blue" />
        <SummaryCard title="Income this month" amount={monthlyIncome} icon={TrendingUp} tone="green" />
        <SummaryCard title="Expenses this month" amount={monthlyExpense} icon={TrendingDown} tone="red" />
        <SummaryCard title="Savings this month" amount={monthlyIncome - monthlyExpense} icon={PiggyBank} tone="violet" />
      </div>

      {exceededCount > 0 && (
        <div className="alert-banner" role="status">
          {exceededCount} budget {exceededCount === 1 ? "category is" : "categories are"} over the monthly limit.{" "}
          <Link to="/budgets" className="link">Review budgets</Link>
        </div>
      )}

      <div className="dashboard-charts">
        <section className="card">
          <h2 className="section-title">Income vs expenses</h2>
          <IncomeExpenseChart transactions={transactions} />
        </section>
        <section className="card">
          <h2 className="section-title">Spending by category</h2>
          <ExpenseCategoryChart transactions={monthTransactions} />
        </section>
      </div>

      <section className="card">
        <div className="section-head">
          <h2 className="section-title">Recent Transactions</h2>
          <Link to="/transactions" className="link">
            View all
          </Link>
        </div>
        <TransactionTable transactions={transactions.slice(0, 5)} />
      </section>
    </>
  );
}
