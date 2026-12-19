export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Investments",
  "Food",
  "Transport",
  "Rent",
  "Utilities",
  "Shopping",
  "Entertainment",
  "Health",
  "Education",
  "Other",
];

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value || 0);

// Dates are stored as UTC midnight, so format in UTC to avoid off-by-one days
export const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export const toInputDate = (value) => new Date(value).toISOString().slice(0, 10);

export const todayInput = () => new Date().toISOString().slice(0, 10);
