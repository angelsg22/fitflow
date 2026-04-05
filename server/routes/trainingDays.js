const express = require("express");
const router = express.Router();
const TrainingDay = require("../models/TrainingDay");
const { requireAuth } = require("../middleware/auth");

const asyncHandler = require("../utils/asyncHandler");

// GET /api/training-days  →  [{ date, routineName }, ...]
router.get("/", requireAuth, asyncHandler(async (req, res) => {
  const days = await TrainingDay.find({ userId: req.user.id }).sort({ date: 1 });
  res.json(days.map(d => ({ date: d.date, routineName: d.routineName || "" })));
}));

function isValidDate(str) {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const d = new Date(str);
  return d instanceof Date && !isNaN(d) && d.toISOString().startsWith(str);
}

// POST /api/training-days  { date: "YYYY-MM-DD", routineName?: string }
router.post("/", requireAuth, asyncHandler(async (req, res) => {
  const { date, routineName = "" } = req.body;
  if (!isValidDate(date)) {
    return res.status(400).json({ error: "Formato de fecha inválido (YYYY-MM-DD)" });
  }
  try {
    await TrainingDay.create({ userId: req.user.id, date, routineName: String(routineName).slice(0, 100) });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ error: "Día ya registrado" });
    throw e;
  }
  res.status(201).json({ date, routineName });
}));

// DELETE /api/training-days/:date
router.delete("/:date", requireAuth, asyncHandler(async (req, res) => {
  if (!isValidDate(req.params.date)) {
    return res.status(400).json({ error: "Formato de fecha inválido (YYYY-MM-DD)" });
  }
  await TrainingDay.deleteOne({ userId: req.user.id, date: req.params.date });
  res.json({ message: "Día eliminado" });
}));

module.exports = router;
