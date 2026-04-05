const express = require("express");
const router = express.Router();
const WeightLog = require("../models/WeightLog");
const { requireAuth } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");
const { isValidObjectId } = require("../utils/validation");

// GET /api/weight-logs?exerciseId=&routineId=
router.get("/", requireAuth, asyncHandler(async (req, res) => {
  const { exerciseId, routineId } = req.query;
  if (exerciseId !== undefined && (typeof exerciseId !== "string" || !isValidObjectId(exerciseId))) {
    return res.status(400).json({ error: "exerciseId inválido" });
  }
  if (routineId !== undefined && (typeof routineId !== "string" || !isValidObjectId(routineId))) {
    return res.status(400).json({ error: "routineId inválido" });
  }
  const query = { userId: req.user.id };
  if (exerciseId) query.exerciseId = exerciseId;
  if (routineId)  query.routineId  = routineId;

  const logs = await WeightLog.find(query).sort({ date: 1 });
  res.json(logs);
}));

// POST /api/weight-logs
router.post("/", requireAuth, asyncHandler(async (req, res) => {
  const { exerciseName, routineId, exerciseId, weight } = req.body;
  if (!exerciseName || typeof exerciseName !== "string" || !routineId || !exerciseId || weight === undefined) {
    return res.status(400).json({ error: "Faltan campos requeridos" });
  }
  if (typeof routineId !== "string" || !isValidObjectId(routineId)) {
    return res.status(400).json({ error: "routineId inválido" });
  }
  if (typeof exerciseId !== "string" || !isValidObjectId(exerciseId)) {
    return res.status(400).json({ error: "exerciseId inválido" });
  }
  const parsedWeight = Number(weight);
  if (isNaN(parsedWeight) || parsedWeight < 0) {
    return res.status(400).json({ error: "El peso debe ser un número positivo" });
  }

  const log = await WeightLog.create({
    userId: req.user.id,
    exerciseName,
    routineId,
    exerciseId,
    weight: parsedWeight
  });
  res.status(201).json(log);
}));

// DELETE /api/weight-logs/exercise/:exerciseId  — borra todo el progreso de un ejercicio
router.delete("/exercise/:exerciseId", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.exerciseId)) {
    return res.status(400).json({ error: "exerciseId inválido" });
  }
  await WeightLog.deleteMany({ userId: req.user.id, exerciseId: req.params.exerciseId });
  res.json({ message: "Progreso eliminado" });
}));

// DELETE /api/weight-logs/:id
router.delete("/:id", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "ID de registro inválido" });
  }
  const log = await WeightLog.findById(req.params.id);
  if (!log) return res.status(404).json({ error: "Registro no encontrado" });
  if (log.userId.toString() !== req.user.id) {
    return res.status(403).json({ error: "No tienes permiso para eliminar este registro" });
  }
  await log.deleteOne();
  res.json({ message: "Registro eliminado" });
}));

module.exports = router;
