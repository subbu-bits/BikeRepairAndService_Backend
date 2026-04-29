const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bikeModel: { type: String, required: true, trim: true },
    issueDescription: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "in-progress", "resolved"],
      default: "pending"
    },
    aiSuggestion: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);