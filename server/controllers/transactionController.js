const Transaction = require("../models/Transaction");

const FIELDS = ["title", "amount", "type", "category", "date", "description"];

// Pick only allowed fields from the request body
const pickFields = (body) =>
  FIELDS.reduce((obj, key) => {
    if (body[key] !== undefined) obj[key] = body[key];
    return obj;
  }, {});

// Extra validation beyond the schema (clear messages, bad dates)
const validateBody = (data, isUpdate = false) => {
  const errors = [];
  if (!isUpdate || data.title !== undefined) {
    if (!data.title || !String(data.title).trim()) errors.push("Title is required");
  }
  if (!isUpdate || data.amount !== undefined) {
    const amount = Number(data.amount);
    if (data.amount === undefined || data.amount === "" || Number.isNaN(amount) || amount <= 0) {
      errors.push("Amount must be a number greater than zero");
    }
  }
  if (!isUpdate || data.type !== undefined) {
    if (!["income", "expense"].includes(data.type)) errors.push("Type must be income or expense");
  }
  if (!isUpdate || data.category !== undefined) {
    if (!data.category || !String(data.category).trim()) errors.push("Category is required");
  }
  if (!isUpdate || data.date !== undefined) {
    if (!data.date || Number.isNaN(new Date(data.date).getTime())) errors.push("A valid date is required");
  }
  return errors;
};

// GET /api/transactions  (optional query: search, type, category, startDate, endDate)
const getTransactions = async (req, res, next) => {
  try {
    const { search, type, category, startDate, endDate } = req.query;
    const filter = { ownerId: req.user.id };

    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: escaped, $options: "i" };
    }
    if (type && ["income", "expense"].includes(type)) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) {
        const end = new Date(endDate);
        end.setUTCHours(23, 59, 59, 999);
        filter.date.$lte = end;
      }
    }

    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });
    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};

// GET /api/transactions/:id
const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, ownerId: req.user.id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

// POST /api/transactions
const createTransaction = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    const errors = validateBody(data);
    if (errors.length) return res.status(400).json({ message: errors.join(", ") });

    const transaction = await Transaction.create({ ...data, ownerId: req.user.id });
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// PUT /api/transactions/:id
const updateTransaction = async (req, res, next) => {
  try {
    const data = pickFields(req.body);
    const errors = validateBody(data, true);
    if (errors.length) return res.status(400).json({ message: errors.join(", ") });

    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      data,
      {
        new: true,
        runValidators: true,
      }
    );
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json(transaction);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/transactions/:id
const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, ownerId: req.user.id });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.status(200).json({ message: "Transaction deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
