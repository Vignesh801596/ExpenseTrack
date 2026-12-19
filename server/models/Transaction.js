const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 100 },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than zero"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: { values: ["income", "expense"], message: "Type must be income or expense" },
    },
    category: { type: String, required: [true, "Category is required"], trim: true },
    date: { type: Date, required: [true, "Date is required"] },
    description: { type: String, trim: true, default: "", maxlength: 500 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transaction", transactionSchema);
