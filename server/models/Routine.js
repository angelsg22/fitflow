const mongoose = require("mongoose");

const idTransform = (doc, ret) => {
  ret.id = ret._id.toString();
  delete ret._id;
  delete ret.__v;
  return ret;
};

const exerciseSchema = new mongoose.Schema({
  name:   { type: String, required: true, trim: true, maxlength: 100 },
  sets:   { type: Number, default: 3,  min: 1, max: 100 },
  reps:   { type: Number, default: 10, min: 1, max: 9999 },
  rest:   { type: Number, default: 60, min: 0, max: 3600 },
  weight: { type: Number, default: 0,  min: 0, max: 9999 },
  notes:  { type: String, default: "", maxlength: 300 }
});
exerciseSchema.set("toJSON", { transform: idTransform });

const routineSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, default: "", maxlength: 500 },
  category:    { type: String, enum: ["General", "Strength", "Cardio", "Flexibility", "HIIT"], default: "General" },
  difficulty:  { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
  duration:    { type: Number, default: 30, min: 1, max: 1440 },
  muscleGroups: { type: [String], default: [] },
  exercises:   [exerciseSchema],
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdAt:   { type: Date, default: Date.now }
});
routineSchema.index({ userId: 1, createdAt: -1 });
routineSchema.set("toJSON", { transform: idTransform });

module.exports = mongoose.model("Routine", routineSchema);
