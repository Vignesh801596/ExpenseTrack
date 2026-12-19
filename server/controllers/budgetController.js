const Budget = require("../models/Budget");

const validMonth = (month) => typeof month === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(month);
const validateBudget = (data) => {
  if (data.month !== undefined && !validMonth(data.month)) return "Month must use YYYY-MM format";
  if (data.categoryLimits !== undefined) {
    if (!Array.isArray(data.categoryLimits)) return "Category limits must be a list";
    if (data.categoryLimits.some((item) => !item || typeof item !== "object")) {
      return "Every budget limit must include a category and amount";
    }
    const categories = data.categoryLimits.map((item) => String(item.category || "").trim().toLowerCase());
    if (categories.some((category) => !category)) return "Every budget limit needs a category";
    if (new Set(categories).size !== categories.length) return "Budget categories must be unique";
    if (
      data.categoryLimits.some(
        (item) => !Number.isFinite(Number(item.amount)) || Number(item.amount) <= 0
      )
    ) {
      return "Every category limit must be greater than zero";
    }
  }
  return "";
};

const getBudgets = async (req, res, next) => {
  try {
    const filter = { ownerId: req.user.id };
    if (req.query.month) {
      if (!validMonth(req.query.month)) return res.status(400).json({ message: "Month must use YYYY-MM format" });
      filter.month = req.query.month;
    }
    res.status(200).json(await Budget.find(filter).sort({ month: -1 }));
  } catch (error) {
    next(error);
  }
};

const createBudget = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "A budget object is required" });
    }
    const data = { month: req.body.month, categoryLimits: req.body.categoryLimits };
    const message = validateBudget(data);
    if (message) return res.status(400).json({ message });
    if (!data.month || !Array.isArray(data.categoryLimits)) {
      return res.status(400).json({ message: "Month and category limits are required" });
    }
    res.status(201).json(await Budget.create({ ...data, ownerId: req.user.id }));
  } catch (error) {
    next(error);
  }
};

const updateBudget = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "A budget object is required" });
    }
    const data = {};
    if (req.body.month !== undefined) data.month = req.body.month;
    if (req.body.categoryLimits !== undefined) data.categoryLimits = req.body.categoryLimits;
    const message = validateBudget(data);
    if (message) return res.status(400).json({ message });
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      data,
      { new: true, runValidators: true }
    );
    if (!budget) return res.status(404).json({ message: "Budget not found" });
    res.status(200).json(budget);
  } catch (error) {
    next(error);
  }
};

const deleteBudget = async (req, res, next) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, ownerId: req.user.id });
    if (!budget) return res.status(404).json({ message: "Budget not found" });
    res.status(200).json({ message: "Budget deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = { getBudgets, createBudget, updateBudget, deleteBudget };
