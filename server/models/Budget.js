const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    month: {
      type: String,
      required: [true, "Month is required"],
      match: [/^\d{4}-(0[1-9]|1[0-2])$/, "Month must use YYYY-MM format"],
    },
    categoryLimits: {
      type: [
        new mongoose.Schema(
          {
            category: { type: String, required: true, trim: true },
            amount: { type: Number, required: true, min: [0.01, "Limit must be greater than zero"] },
          },
          { _id: false }
        ),
      ],
      default: [],
    },
  },
  { timestamps: true }
);

budgetSchema.index({ ownerId: 1, month: 1 }, { unique: true, name: "ownerId_1_month_1" });

module.exports = mongoose.model("Budget", budgetSchema);
