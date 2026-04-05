const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const RefreshToken = require("../models/RefreshToken");
const { requireAuth } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");

const JWT_SECRET         = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const REFRESH_TTL_MS     = 7 * 24 * 60 * 60 * 1000; // 7 días

function signToken(user) {
  return jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    { id: user._id, jti: crypto.randomBytes(16).toString("hex") }, // jti garantiza unicidad
    JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );
}

async function createRefreshToken(user) {
  const rawToken = signRefreshToken(user);
  await RefreshToken.create({
    userId:    user._id,
    tokenHash: RefreshToken.hash(rawToken),
    expiresAt: new Date(Date.now() + REFRESH_TTL_MS)
  });
  return rawToken;
}

function setAuthCookies(res, token, refreshToken) {
  const isProduction = process.env.NODE_ENV === "production";
  const cookieOpts = { httpOnly: true, sameSite: "strict", secure: isProduction };
  res.cookie("token",        token,        { ...cookieOpts, maxAge: 60 * 60 * 1000 });          // 1h
  res.cookie("refreshToken", refreshToken, { ...cookieOpts, maxAge: REFRESH_TTL_MS });           // 7d
}

function clearAuthCookies(res) {
  res.clearCookie("token");
  res.clearCookie("refreshToken");
}

// POST /api/auth/register
router.post("/register", asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  if (password.length < 8) return res.status(400).json({ error: "La contraseña debe tener al menos 8 caracteres" });

  const exists = await User.findOne({ username });
  if (exists) return res.status(400).json({ error: "Ese nombre de usuario ya está en uso" });

  const user         = await User.create({ username, password, role: "user" });
  const token        = signToken(user);
  const refreshToken = await createRefreshToken(user);
  setAuthCookies(res, token, refreshToken);
  res.status(201).json({ user: user.toJSON() });
}));

// PUT /api/auth/password
router.put("/password", requireAuth, asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ error: "Ambas contraseñas son requeridas" });
  if (newPassword.length < 8) return res.status(400).json({ error: "La nueva contraseña debe tener al menos 8 caracteres" });

  const user = await User.findById(req.user.id);
  if (!user || !(await user.comparePassword(currentPassword))) {
    return res.status(401).json({ error: "Contraseña actual incorrecta" });
  }
  user.password = newPassword;
  await user.save();

  // Invalidar TODOS los refresh tokens del usuario al cambiar contraseña
  await RefreshToken.deleteMany({ userId: user._id });
  clearAuthCookies(res);

  res.json({ message: "Contraseña actualizada correctamente. Inicia sesión de nuevo." });
}));

// PUT /api/auth/profile - actualizar nombre de usuario
router.put("/profile", requireAuth, asyncHandler(async (req, res) => {
  const { username } = req.body;
  if (!username || !username.trim()) return res.status(400).json({ error: "El nombre de usuario es requerido" });

  const trimmed = username.trim();
  if (trimmed.length < 3 || trimmed.length > 30) {
    return res.status(400).json({ error: "El nombre de usuario debe tener entre 3 y 30 caracteres" });
  }
  if (!/^[a-zA-Z0-9_.-]+$/.test(trimmed)) {
    return res.status(400).json({ error: "El nombre de usuario solo puede contener letras, números, guiones y puntos" });
  }

  const exists = await User.findOne({ username: trimmed, _id: { $ne: req.user.id } });
  if (exists) return res.status(400).json({ error: "Ese nombre de usuario ya está en uso" });

  const user = await User.findByIdAndUpdate(req.user.id, { username: trimmed }, { new: true, runValidators: true });
  if (!user) return res.status(404).json({ error: "Usuario no encontrado" });

  const token = signToken(user);
  setAuthCookies(res, token, req.cookies?.refreshToken || "");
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

  await RefreshToken.deleteMany({ userId: user._id });
  await User.findByIdAndDelete(req.user.id);
  clearAuthCookies(res);
  res.json({ message: "Cuenta eliminada correctamente" });
}));

const LOCKOUT_MAX_ATTEMPTS = 10;
const LOCKOUT_DURATION_MS  = 15 * 60 * 1000; // 15 minutos
// Hash ficticio para bcrypt dummy compare (previene timing attack por username).
// Generado con: bcrypt.hashSync(crypto.randomBytes(16).toString("hex"), 12)
const DUMMY_HASH = "$2b$12$aC.W4tmfwKjmmU7Pv/aQaeAaA3DecyrVaCKDArHf05yrjZ0UMuMA6";

// POST /api/auth/login
router.post("/login", asyncHandler(async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password || typeof username !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Usuario y contraseña requeridos" });
  }

  const user = await User.findOne({ username });

  // Verificar lockout (incluso si el usuario no existe, para no revelar su existencia)
  if (user?.lockedUntil && user.lockedUntil > new Date()) {
    const remaining = Math.ceil((user.lockedUntil - Date.now()) / 60000);
    return res.status(423).json({
      error: `Cuenta bloqueada temporalmente. Intenta de nuevo en ${remaining} min.`
    });
  }

  // Siempre ejecutar bcrypt para evitar timing attack por existencia de usuario
  const passwordOk = user
    ? await user.comparePassword(password)
    : (void await bcrypt.compare(password, DUMMY_HASH), false);
  if (!user || !passwordOk) {
    // Incrementar contador de intentos fallidos si el usuario existe
    if (user) {
      user.failedLoginAttempts += 1;
      if (user.failedLoginAttempts >= LOCKOUT_MAX_ATTEMPTS) {
        user.lockedUntil = new Date(Date.now() + LOCKOUT_DURATION_MS);
        user.failedLoginAttempts = 0;
      }
      await user.save({ validateBeforeSave: false });
    }
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }

  // Login exitoso — resetear contador
  if (user.failedLoginAttempts > 0 || user.lockedUntil) {
    user.failedLoginAttempts = 0;
    user.lockedUntil = null;
    await user.save({ validateBeforeSave: false });
  }

  const token        = signToken(user);
  const refreshToken = await createRefreshToken(user);
  setAuthCookies(res, token, refreshToken);
  res.json({ user: user.toJSON() });
}));

// POST /api/auth/refresh  — rotation: consume el token viejo, emite par nuevo
router.post("/refresh", asyncHandler(async (req, res) => {
  const rawToken = req.cookies?.refreshToken;
  if (!rawToken) return res.status(401).json({ error: "Refresh token requerido" });

  let payload;
  try {
    payload = jwt.verify(rawToken, JWT_REFRESH_SECRET);
  } catch {
    return res.status(401).json({ error: "Refresh token inválido o expirado. Inicia sesión de nuevo." });
  }

  // Verificar que el token está en la DB (no ha sido usado ni revocado)
  const tokenHash = RefreshToken.hash(rawToken);
  const stored    = await RefreshToken.findOneAndDelete({ userId: payload.id, tokenHash });
  if (!stored) {
    // Token ya usado o robado — revocar TODOS los tokens del usuario (precaución)
    await RefreshToken.deleteMany({ userId: payload.id });
    clearAuthCookies(res);
    return res.status(401).json({ error: "Refresh token inválido. Inicia sesión de nuevo." });
  }

  const user = await User.findById(payload.id);
  if (!user) return res.status(401).json({ error: "Usuario no encontrado" });

  const newToken        = signToken(user);
  const newRefreshToken = await createRefreshToken(user);
  setAuthCookies(res, newToken, newRefreshToken);
  res.json({ ok: true });
}));

// GET /api/auth/me — verifica sesión activa
router.get("/me", requireAuth, asyncHandler(async (req, res) => {
  res.json({ ok: true });
}));

// POST /api/auth/logout
router.post("/logout", asyncHandler(async (req, res) => {
  const rawToken = req.cookies?.refreshToken;
  if (rawToken) {
    try {
      const payload = jwt.verify(rawToken, JWT_REFRESH_SECRET);
      const tokenHash = RefreshToken.hash(rawToken);
      await RefreshToken.deleteOne({ userId: payload.id, tokenHash });
    } catch {}
  }
  clearAuthCookies(res);
  res.json({ message: "Sesión cerrada" });
}));

module.exports = router;
