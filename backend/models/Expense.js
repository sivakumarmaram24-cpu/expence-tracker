const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },
    type: {
  type: String,
  enum: ["Income", "Expense"],
  required: true,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Expense", expenseSchema);