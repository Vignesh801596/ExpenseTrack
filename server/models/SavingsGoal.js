const mongoose = require("mongoose");

const savingsGoalSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: [true, "Goal name is required"], trim: true, maxlength: 100 },
    targetAmount: { type: Number, required: true, min: [0.01, "Target must be greater than zero"] },
    currentAmount: { type: Number, default: 0, min: 0 },
    targetDate: { type: Date, required: [true, "Target date is required"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SavingsGoal", savingsGoalSchema);
