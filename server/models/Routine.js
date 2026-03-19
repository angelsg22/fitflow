const mongoose = require("mongoose");

const idTransform = (doc, ret) => {
  ret.id = ret._id.toString();
  delete ret._id;
  delete ret.__v;
  return ret;
};

const exerciseSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  sets:   { type: Number, default: 3 },
  reps:   { type: Number, default: 10 },
  rest:   { type: Number, default: 60 },
  weight: { type: Number, default: 0 },
  notes:  { type: String, default: "" }
});
exerciseSchema.set("toJSON", { transform: idTransform });

const routineSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: "" },
  category:    { type: String, default: "General" },
  difficulty:  { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
  duration:    { type: Number, default: 30 },
  muscleGroups: { type: [String], default: [] },
  exercises:   [exerciseSchema],
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdAt:   { type: Date, default: Date.now }
});
routineSchema.set("toJSON", { transform: idTransform });

module.exports = mongoose.model("Routine", routineSchema);
