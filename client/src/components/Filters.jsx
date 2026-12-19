import { Search, RotateCcw } from "lucide-react";
import { CATEGORIES } from "../utils.js";

export const emptyFilters = { search: "", type: "", category: "", startDate: "", endDate: "" };

export default function Filters({ filters, onChange, onReset }) {
  const handleChange = (e) => onChange({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="card filters">
      <div className="search-box">
        <Search size={16} />
        <input
          name="search"
          placeholder="Search by title..."
          value={filters.search}
          onChange={handleChange}
        />
      </div>
      <select name="type" value={filters.type} onChange={handleChange}>
        <option value="">All types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <label className="date-filter">
        From
        <input name="startDate" type="date" value={filters.startDate} onChange={handleChange} />
      </label>
      <label className="date-filter">
        To
        <input name="endDate" type="date" value={filters.endDate} onChange={handleChange} />
      </label>
      <button className="btn btn-outline" onClick={onReset}>
        <RotateCcw size={16} /> Reset
      </button>
    </div>
  );
}
