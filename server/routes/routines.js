const express = require("express");
const router = express.Router();
const Routine = require("../models/Routine");

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// GET all routines
router.get("/", asyncHandler(async (req, res) => {
  const routines = await Routine.find().sort({ createdAt: -1 });
  res.json(routines.map(r => r.toJSON()));
}));

// GET single routine
router.get("/:id", asyncHandler(async (req, res) => {
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  res.json(routine.toJSON());
}));

// POST create routine
router.post("/", asyncHandler(async (req, res) => {
  const { name, description, category, duration, difficulty, muscleGroups } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre es requerido" });

  const routine = await Routine.create({
    name,
    description: description || "",
    category: category || "General",
    duration: Number(duration) || 30,
    difficulty: difficulty || "Beginner",
    muscleGroups: Array.isArray(muscleGroups) ? muscleGroups : []
  });
  res.status(201).json(routine.toJSON());
}));

// PUT update routine
router.put("/:id", asyncHandler(async (req, res) => {
  const { name, description, category, duration, difficulty, muscleGroups } = req.body;
  const update = {};
  if (name !== undefined)         update.name = name;
  if (description !== undefined)  update.description = description;
  if (category !== undefined)     update.category = category;
  if (difficulty !== undefined)   update.difficulty = difficulty;
  if (duration !== undefined)     update.duration = Number(duration);
  if (muscleGroups !== undefined) update.muscleGroups = Array.isArray(muscleGroups) ? muscleGroups : [];

  const routine = await Routine.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  res.json(routine.toJSON());
}));

// DELETE routine
router.delete("/:id", asyncHandler(async (req, res) => {
  const routine = await Routine.findByIdAndDelete(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  res.json({ message: "Rutina eliminada" });
}));

// POST add exercise to routine
router.post("/:id/exercises", asyncHandler(async (req, res) => {
  const { name, sets, reps, rest, weight, notes } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre del ejercicio es requerido" });

  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });

  routine.exercises.push({
    name,
    sets:   Number(sets)   || 3,
    reps:   Number(reps)   || 10,
    rest:   Number(rest)   || 60,
    weight: Number(weight) || 0,
    notes:  notes || ""
  });
  await routine.save();

  const added = routine.exercises[routine.exercises.length - 1];
  res.status(201).json(added.toJSON());
}));

// PUT edit exercise
router.put("/:id/exercises/:exId", asyncHandler(async (req, res) => {
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });

  const ex = routine.exercises.id(req.params.exId);
  if (!ex) return res.status(404).json({ error: "Ejercicio no encontrado" });

  const { name, sets, reps, rest, weight, notes } = req.body;
  if (name   !== undefined) ex.name   = name;
  if (sets   !== undefined) ex.sets   = Number(sets);
  if (reps   !== undefined) ex.reps   = Number(reps);
  if (rest   !== undefined) ex.rest   = Number(rest);
  if (weight !== undefined) ex.weight = Number(weight);
  if (notes  !== undefined) ex.notes  = notes;

  await routine.save();
  res.json(ex.toJSON());
}));

// DELETE exercise from routine
router.delete("/:id/exercises/:exId", asyncHandler(async (req, res) => {
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });

  const ex = routine.exercises.id(req.params.exId);
  if (!ex) return res.status(404).json({ error: "Ejercicio no encontrado" });

  ex.deleteOne();
  await routine.save();
  res.json({ message: "Ejercicio eliminado" });
}));

module.exports = router;
