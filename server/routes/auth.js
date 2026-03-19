const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

function signToken(user) {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET || "fitflow_secret",
    { expiresIn: "8h" }
  );
}

// POST /api/auth/register
router.post("/register", asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  if (password.length < 6) return res.status(400).json({ error: "La contraseña debe tener al menos 6 caracteres" });

  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ error: "Ese nombre de usuario ya está en uso" });

  const user = await User.create({ username, password, role: "user" });
  res.status(201).json({ token: signToken(user), user: user.toJSON() });
}));

// PUT /api/auth/password
router.put("/password", requireAuth, asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ error: "Ambas contraseñas son requeridas" });
  if (newPassword.length < 6) return res.status(400).json({ error: "La nueva contraseña debe tener al menos 6 caracteres" });

  const user = await User.findById(req.user.id);
  if (!user || !(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ error: "Contraseña actual incorrecta" });
  }
  user.password = newPassword;
  await user.save();
  res.json({ message: "Contraseña actualizada correctamente" });
}));

// PUT /api/auth/profile - actualizar nombre de usuario
router.put("/profile", requireAuth, asyncHandler(async (req, res) => {
  const { username } = req.body;
  if (!username || !username.trim()) return res.status(400).json({ error: "El nombre de usuario es requerido" });

  const exists = await User.findOne({ username: username.trim(), _id: { $ne: req.user.id } });
  if (exists) return res.status(400).json({ error: "Ese nombre de usuario ya está en uso" });

  const user = await User.findByIdAndUpdate(req.user.id, { username: username.trim() }, { new: true });
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

  const token = signToken(user);
  res.json({ token, user: user.toJSON() });
}));

// DELETE /api/auth/account - eliminar cuenta propia
router.delete("/account", requireAuth, asyncHandler(async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: "Se requiere tu contraseña para confirmar" });

  const user = await User.findById(req.user.id);
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: "Contraseña incorrecta" });
  }
  if (user.role === "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });
    if (adminCount <= 1) return res.status(400).json({ error: "No puedes eliminar la última cuenta de administrador" });
  }
  await User.findByIdAndDelete(req.user.id);
  res.json({ message: "Cuenta eliminada correctamente" });
}));

// POST /api/auth/login
router.post("/login", asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }

  const user = await User.findOne({ username });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }

  res.json({ token: signToken(user), user: user.toJSON() });
}));

module.exports = router;
