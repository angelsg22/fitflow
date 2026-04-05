const express = require("express");
const router = express.Router();
const Routine = require("../models/Routine");
const WeightLog = require("../models/WeightLog");
const { requireAuth, optionalAuth } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");
const { isValidObjectId } = require("../utils/validation");

const VALID_DIFFICULTIES  = ["Beginner", "Intermediate", "Advanced"];
const VALID_CATEGORIES    = ["General", "Strength", "Cardio", "Flexibility", "HIIT"];
const VALID_MUSCLE_GROUPS = [
  "pectoral", "espalda", "abdominales", "hombros", "biceps", "triceps",
  "antebrazos", "trapecio", "gluteos", "cuadriceps", "isquiotibiales", "gemelos", "cuello"
];

function sanitizeMuscleGroups(input) {
  if (!Array.isArray(input)) return [];
  return input.filter(m => VALID_MUSCLE_GROUPS.includes(m)).slice(0, VALID_MUSCLE_GROUPS.length);
}

function canModify(user, routine) {
  if (!user) return false;
  if (user.role === "admin") return true;
  return routine.userId && routine.userId.toString() === user.id;
}

// GET all routines (con paginación: ?page=1&limit=20)
router.get("/", optionalAuth, asyncHandler(async (req, res) => {
  const query = req.user
    ? { $or: [{ userId: req.user.id }, { userId: null }] }
    : { userId: null };

  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 50));
  const skip  = (page - 1) * limit;

  const [routines, total] = await Promise.all([
    Routine.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Routine.countDocuments(query)
  ]);

  res.json({
    data:  routines.map(r => r.toJSON()),
    total,
    page,
    pages: Math.ceil(total / limit)
  });
}));

// GET single routine
router.get("/:id", optionalAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (routine.userId !== null) {
    if (!req.user || (req.user.role !== "admin" && routine.userId.toString() !== req.user.id)) {
      return res.status(404).json({ error: "Rutina no encontrada" });
    }
  }
  res.json(routine.toJSON());
}));

// POST create routine
router.post("/", requireAuth, asyncHandler(async (req, res) => {
  const { name, description, category, duration, difficulty, muscleGroups } = req.body;
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "El nombre es requerido" });
  }
  if (name.trim().length > 100) {
    return res.status(400).json({ error: "El nombre no puede superar 100 caracteres" });
  }
  if (description && description.length > 500) {
    return res.status(400).json({ error: "La descripción no puede superar 500 caracteres" });
  }
  if (difficulty && !VALID_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({ error: `Dificultad inválida. Valores válidos: ${VALID_DIFFICULTIES.join(", ")}` });
  }
  if (category && !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `Categoría inválida. Valores válidos: ${VALID_CATEGORIES.join(", ")}` });
  }
  const parsedDuration = Number(duration);
  if (duration !== undefined && (isNaN(parsedDuration) || parsedDuration < 1 || parsedDuration > 1440)) {
    return res.status(400).json({ error: "La duración debe ser un número entre 1 y 1440 minutos" });
  }

  const routine = await Routine.create({
    name:         name.trim(),
    description:  description ? String(description).slice(0, 500) : "",
    category:     VALID_CATEGORIES.includes(category) ? category : "General",
    duration:     parsedDuration || 30,
    difficulty:   difficulty || "Beginner",
    muscleGroups: sanitizeMuscleGroups(muscleGroups),
    userId: req.user.id
  });
  res.status(201).json(routine.toJSON());
}));

// PUT update routine
router.put("/:id", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, routine)) return res.status(403).json({ error: "No tienes permiso para editar esta rutina" });

  const { name, description, category, duration, difficulty, muscleGroups } = req.body;
  if (name !== undefined && (typeof name !== "string" || !name.trim() || name.trim().length > 100)) {
    return res.status(400).json({ error: "Nombre inválido (1-100 caracteres)" });
  }
  if (description !== undefined && description.length > 500) {
    return res.status(400).json({ error: "La descripción no puede superar 500 caracteres" });
  }
  if (difficulty !== undefined && !VALID_DIFFICULTIES.includes(difficulty)) {
    return res.status(400).json({ error: `Dificultad inválida. Valores válidos: ${VALID_DIFFICULTIES.join(", ")}` });
  }
  if (category !== undefined && !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `Categoría inválida. Valores válidos: ${VALID_CATEGORIES.join(", ")}` });
  }
  if (duration !== undefined) {
    const parsedDuration = Number(duration);
    if (isNaN(parsedDuration) || parsedDuration < 1 || parsedDuration > 1440) {
      return res.status(400).json({ error: "La duración debe ser un número entre 1 y 1440 minutos" });
    }
  }
  const update = {};
  if (name !== undefined)         update.name = name.trim();
  if (description !== undefined)  update.description = description;
  if (category !== undefined)     update.category = category;
  if (difficulty !== undefined)   update.difficulty = difficulty;
  if (duration !== undefined)     update.duration = Number(duration);
  if (muscleGroups !== undefined) update.muscleGroups = sanitizeMuscleGroups(muscleGroups);

  const updated = await Routine.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
  res.json(updated.toJSON());
}));

// POST duplicate routine
router.post("/:id/duplicate", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  const original = await Routine.findById(req.params.id);
  if (!original) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, original)) return res.status(403).json({ error: "No tienes permiso para duplicar esta rutina" });

  const copy = await Routine.create({
    name:         `${original.name} (copia)`,
    description:  original.description,
    category:     original.category,
    difficulty:   original.difficulty,
    duration:     original.duration,
    muscleGroups: original.muscleGroups,
    exercises:    original.exercises.map(ex => ({
      name: ex.name, sets: ex.sets, reps: ex.reps, rest: ex.rest, weight: ex.weight, notes: ex.notes
    })),
    userId: req.user.id
  });
  res.status(201).json(copy.toJSON());
}));

// DELETE routine
router.delete("/:id", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, routine)) return res.status(403).json({ error: "No tienes permiso para eliminar esta rutina" });

  await WeightLog.deleteMany({ routineId: routine._id.toString() });
  await routine.deleteOne();
  res.json({ message: "Rutina eliminada" });
}));

// POST add exercise to routine
router.post("/:id/exercises", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  const { name, sets, reps, rest, weight, notes } = req.body;
  if (!name) return res.status(400).json({ error: "El nombre del ejercicio es requerido" });

  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, routine)) return res.status(403).json({ error: "No tienes permiso para modificar esta rutina" });

  const parsedWeight = Number(weight) || 0;
  routine.exercises.push({
    name,
    sets:   Number(sets) || 3,
    reps:   Number(reps) || 10,
    rest:   Number(rest) || 60,
    weight: parsedWeight,
    notes:  notes || ""
  });
  await routine.save();

  const added = routine.exercises[routine.exercises.length - 1];

  if (parsedWeight > 0) {
    await WeightLog.create({
      userId:       req.user.id,
      exerciseName: name,
      routineId:    routine._id.toString(),
      exerciseId:   added._id.toString(),
      weight:       parsedWeight
    });
  }

  res.status(201).json(added.toJSON());
}));

// PUT edit exercise
router.put("/:id/exercises/:exId", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  if (!isValidObjectId(req.params.exId)) return res.status(400).json({ error: "ID de ejercicio inválido" });
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, routine)) return res.status(403).json({ error: "No tienes permiso para modificar esta rutina" });

  const ex = routine.exercises.id(req.params.exId);
  if (!ex) return res.status(404).json({ error: "Ejercicio no encontrado" });

  const { name, sets, reps, rest, weight, notes } = req.body;
  const oldWeight = ex.weight;

  if (name !== undefined) {
    if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
      return res.status(400).json({ error: "Nombre de ejercicio inválido" });
    }
    ex.name = name.trim();
  }
  const numericFields = { sets: [1, 50], reps: [1, 999], rest: [0, 600], weight: [0, 9999] };
  for (const [field, [min, max]] of Object.entries(numericFields)) {
    const val = req.body[field];
    if (val !== undefined) {
      const n = Number(val);
      if (isNaN(n) || n < min || n > max) {
        return res.status(400).json({ error: `Valor de ${field} inválido` });
      }
      ex[field] = n;
    }
  }
  if (notes !== undefined) {
    if (typeof notes !== "string" || notes.length > 300) {
      return res.status(400).json({ error: "Las notas no pueden superar 300 caracteres" });
    }
    ex.notes = notes.trim();
  }

  await routine.save();

  const newWeight = Number(weight);
  if (weight !== undefined && newWeight > 0 && newWeight !== oldWeight) {
    await WeightLog.create({
      userId:       req.user.id,
      exerciseName: ex.name,
      routineId:    req.params.id,
      exerciseId:   req.params.exId,
      weight:       newWeight
    });
  }

  res.json(ex.toJSON());
}));

// DELETE exercise from routine
router.delete("/:id/exercises/:exId", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) return res.status(400).json({ error: "ID de rutina inválido" });
  if (!isValidObjectId(req.params.exId)) return res.status(400).json({ error: "ID de ejercicio inválido" });
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  if (!canModify(req.user, routine)) return res.status(403).json({ error: "No tienes permiso para modificar esta rutina" });

  const ex = routine.exercises.id(req.params.exId);
  if (!ex) return res.status(404).json({ error: "Ejercicio no encontrado" });

  await WeightLog.deleteMany({ exerciseId: req.params.exId });
  ex.deleteOne();
  await routine.save();
  res.json({ message: "Ejercicio eliminado" });
}));

module.exports = router;
