const SavingsGoal = require("../models/SavingsGoal");

const validDate = (value) => value && !Number.isNaN(new Date(value).getTime());

const getGoals = async (req, res, next) => {
  try {
    res.status(200).json(
      await SavingsGoal.find({ ownerId: req.user.id }).sort({ targetDate: 1, createdAt: -1 })
    );
  } catch (error) {
    next(error);
  }
};

const createGoal = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "A savings goal object is required" });
    }
    const { name, targetAmount, targetDate } = req.body;
    if (!name || !String(name).trim()) return res.status(400).json({ message: "Goal name is required" });
    if (!Number.isFinite(Number(targetAmount)) || Number(targetAmount) <= 0) {
      return res.status(400).json({ message: "Target amount must be greater than zero" });
    }
    if (!validDate(targetDate)) return res.status(400).json({ message: "A valid target date is required" });
    res.status(201).json(
      await SavingsGoal.create({ name, targetAmount, targetDate, ownerId: req.user.id })
    );
  } catch (error) {
    next(error);
  }
};

const updateGoal = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "A savings goal object is required" });
    }
    const data = {};
    if (req.body.name !== undefined) data.name = req.body.name;
    if (req.body.targetAmount !== undefined) data.targetAmount = req.body.targetAmount;
    if (req.body.targetDate !== undefined) data.targetDate = req.body.targetDate;
    if (data.name !== undefined && !String(data.name).trim()) {
      return res.status(400).json({ message: "Goal name is required" });
    }
    if (data.targetAmount !== undefined && (!Number.isFinite(Number(data.targetAmount)) || Number(data.targetAmount) <= 0)) {
      return res.status(400).json({ message: "Target amount must be greater than zero" });
    }
    if (data.targetDate !== undefined && !validDate(data.targetDate)) {
      return res.status(400).json({ message: "A valid target date is required" });
    }
    const goal = await SavingsGoal.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      data,
      { new: true, runValidators: true }
    );
    if (!goal) return res.status(404).json({ message: "Savings goal not found" });
    res.status(200).json(goal);
  } catch (error) {
    next(error);
  }
};

const addContribution = async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "A contribution amount is required" });
    }
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: "Contribution must be greater than zero" });
    }
    const goal = await SavingsGoal.findOneAndUpdate(
      { _id: req.params.id, ownerId: req.user.id },
      { $inc: { currentAmount: amount } },
      { new: true, runValidators: true }
    );
    if (!goal) return res.status(404).json({ message: "Savings goal not found" });
    res.status(200).json(goal);
  } catch (error) {
    next(error);
  }
};

const deleteGoal = async (req, res, next) => {
  try {
    const goal = await SavingsGoal.findOneAndDelete({ _id: req.params.id, ownerId: req.user.id });
    if (!goal) return res.status(404).json({ message: "Savings goal not found" });
    res.status(200).json({ message: "Savings goal deleted", id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = { getGoals, createGoal, updateGoal, addContribution, deleteGoal };
