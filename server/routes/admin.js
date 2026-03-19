const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Routine = require("../models/Routine");

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// GET /api/admin/stats
router.get("/stats", asyncHandler(async (req, res) => {
  const [totalUsers, totalRoutines, routines, byCategory, byDifficulty] = await Promise.all([
    User.countDocuments(),
    Routine.countDocuments(),
    Routine.find(),
    Routine.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }]),
    Routine.aggregate([{ $group: { _id: "$difficulty", count: { $sum: 1 } } }])
  ]);

  const totalExercises = routines.reduce((sum, r) => sum + r.exercises.length, 0);

  res.json({ totalUsers, totalRoutines, totalExercises, byCategory, byDifficulty });
}));

// GET /api/admin/users
router.get("/users", asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users.map(u => u.toJSON()));
}));

// POST /api/admin/users
router.post("/users", asyncHandler(async (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }
  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ error: "El usuario ya existe" });

  const user = await User.create({ username, password, role: role || "user" });
  res.status(201).json(user.toJSON());
}));

// PUT /api/admin/users/:id
router.put("/users/:id", asyncHandler(async (req, res) => {
  const { role, password } = req.body;
  const update = {};
  if (role) update.role = role;
  if (password) update.password = await bcrypt.hash(password, 10);

  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
  res.json(user.toJSON());
}));

// DELETE /api/admin/users/:id
router.delete("/users/:id", asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
  res.json({ message: "Usuario eliminado" });
}));

// GET /api/admin/routines
router.get("/routines", asyncHandler(async (req, res) => {
  const routines = await Routine.find()
    .populate("userId", "username")
    .sort({ createdAt: -1 });
  res.json(routines.map(r => r.toJSON()));
}));

// DELETE /api/admin/routines/:id
router.delete("/routines/:id", asyncHandler(async (req, res) => {
  const routine = await Routine.findByIdAndDelete(req.params.id);
  if (!routine) return res.status(404).json({ error: "Rutina no encontrada" });
  res.json({ message: "Rutina eliminada" });
}));

module.exports = router;
