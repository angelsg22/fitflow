const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Routine = require("../models/Routine");
const WeightLog = require("../models/WeightLog");
const asyncHandler = require("../utils/asyncHandler");
const { isValidObjectId } = require("../utils/validation");

const VALID_ROLES = ["admin", "user"];

// GET /api/admin/stats
router.get("/stats", asyncHandler(async (req, res) => {
  const [totalUsers, totalRoutines, exercisesResult, byCategory, byDifficulty] = await Promise.all([
    User.countDocuments(),
    Routine.countDocuments(),
    Routine.aggregate([{ $group: { _id: null, total: { $sum: { $size: "$exercises" } } } }]),
    Routine.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
    Routine.aggregate([{ $group: { _id: "$difficulty", count: { $sum: 1 } } }])
  ]);

  const totalExercises = exercisesResult[0]?.total ?? 0;

  res.json({ totalUsers, totalRoutines, totalExercises, byCategory, byDifficulty });
}));

// GET /api/admin/users?page=1&limit=20
router.get("/users", asyncHandler(async (req, res) => {
  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
  const skip  = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments()
  ]);
  res.json({ data: users.map(u => u.toJSON()), total, page, pages: Math.ceil(total / limit) });
}));

// POST /api/admin/users
router.post("/users", asyncHandler(async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: "La contraseña debe tener al menos 8 caracteres" });
  }
  if (role && !VALID_ROLES.includes(role)) {
    return res.status(400).json({ error: "Rol inválido" });
  }
  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ error: "El usuario ya existe" });

  const user = await User.create({ username, password, role: VALID_ROLES.includes(role) ? role : "user" });
  res.status(201).json(user.toJSON());
}));

// PUT /api/admin/users/:id
router.put("/users/:id", asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "ID de usuario inválido" });
  }
  const { role, password } = req.body;
  if (role && !VALID_ROLES.includes(role)) {
    return res.status(400).json({ error: "Rol inválido" });
  }

  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

  if (role) user.role = role;
  if (password) {
    if (password.length < 8) {
      return res.status(400).json({ error: "La contraseña debe tener al menos 8 caracteres" });
    }
    user.password = password; // pre-save hook hashea automáticamente
  }
  await user.save();
  res.json(user.toJSON());
}));

// DELETE /api/admin/users/:id
router.delete("/users/:id", asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "ID de usuario inválido" });
  }
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

  if (user.role === "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount <= 1) {
      return res.status(400).json({ error: "No puedes eliminar el último administrador" });
    }
  }

  await user.deleteOne();
  res.json({ message: "Usuario eliminado" });
}));

// GET /api/admin/routines?page=1&limit=20
router.get("/routines", asyncHandler(async (req, res) => {
  const page  = Math.max(1, parseInt(req.query.page)  || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
  const skip  = (page - 1) * limit;

  const [routines, total] = await Promise.all([
    Routine.find().populate("userId", "username").sort({ createdAt: -1 }).skip(skip).limit(limit),
    Routine.countDocuments()
  ]);
  res.json({ data: routines.map(r => r.toJSON()), total, page, pages: Math.ceil(total / limit) });
}));

// DELETE /api/admin/routines/:id
router.delete("/routines/:id", asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "ID de rutina inválido" });
  }
  const routine = await Routine.findById(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  await WeightLog.deleteMany({ routineId: routine._id.toString() });
  await routine.deleteOne();
  res.json({ message: "Rutina eliminada" });
}));

module.exports = router;
