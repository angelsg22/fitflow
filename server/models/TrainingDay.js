const mongoose = require("mongoose");

const trainingDaySchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date:        { type: String, required: true }, // "YYYY-MM-DD"
  routineName: { type: String, default: "" }
});

trainingDaySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("TrainingDay", trainingDaySchema);
