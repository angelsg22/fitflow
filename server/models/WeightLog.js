const mongoose = require("mongoose");

const weightLogSchema = new mongoose.Schema({
  userId:       { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  exerciseName: { type: String, required: true, trim: true, maxlength: 100 },
  routineId:    { type: String, required: true },
  exerciseId:   { type: String, required: true },
  weight:       { type: Number, required: true, min: 0, max: 9999 },
  date:         { type: Date, default: Date.now }
});

weightLogSchema.index({ userId: 1, date: 1 });
weightLogSchema.index({ userId: 1, exerciseId: 1, date: 1 });

module.exports = mongoose.model("WeightLog", weightLogSchema);
