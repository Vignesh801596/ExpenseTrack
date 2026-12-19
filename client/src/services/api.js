import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

const AUTH_TOKEN_KEY = "expensetrack_token";

export const getAuthToken = () =>
  sessionStorage.getItem(AUTH_TOKEN_KEY) || localStorage.getItem(AUTH_TOKEN_KEY);

export const storeAuthToken = (token, rememberMe) => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
  (rememberMe ? localStorage : sessionStorage).setItem(AUTH_TOKEN_KEY, token);
};

export const clearAuthToken = () => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  sessionStorage.removeItem(AUTH_TOKEN_KEY);
};

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Turn any Axios error into a readable message
export const getErrorMessage = (error) => {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.request) return "Cannot reach the server. Make sure the backend is running.";
  return error.message || "Something went wrong";
};

export const loginUser = async (email, password, rememberMe) => {
  const { data } = await api.post("/auth/login", { email, password, rememberMe });
  return data;
};

export const registerUser = async (email, password) => {
  const { data } = await api.post("/auth/register", { email, password });
  return data;
};

export const fetchCurrentUser = async () => {
  const { data } = await api.get("/auth/me");
  return data.user;
};

export const fetchTransactions = async (params = {}) => {
  const { data } = await api.get("/transactions", { params });
  return data;
};

export const createTransaction = async (payload) => {
  const { data } = await api.post("/transactions", payload);
  return data;
};

export const updateTransaction = async (id, payload) => {
  const { data } = await api.put(`/transactions/${id}`, payload);
  return data;
};

export const deleteTransaction = async (id) => {
  const { data } = await api.delete(`/transactions/${id}`);
  return data;
};

export const fetchBudgets = async (params = {}) => {
  const { data } = await api.get("/budgets", { params });
  return data;
};

export const createBudget = async (payload) => {
  const { data } = await api.post("/budgets", payload);
  return data;
};

export const updateBudget = async (id, payload) => {
  const { data } = await api.put(`/budgets/${id}`, payload);
  return data;
};

export const deleteBudget = async (id) => {
  const { data } = await api.delete(`/budgets/${id}`);
  return data;
};

export const fetchGoals = async () => {
  const { data } = await api.get("/goals");
  return data;
};

export const createGoal = async (payload) => {
  const { data } = await api.post("/goals", payload);
  return data;
};

export const updateGoal = async (id, payload) => {
  const { data } = await api.put(`/goals/${id}`, payload);
  return data;
};

export const addGoalContribution = async (id, amount) => {
  const { data } = await api.post(`/goals/${id}/contributions`, { amount });
  return data;
};

export const deleteGoal = async (id) => {
  const { data } = await api.delete(`/goals/${id}`);
  return data;
};
