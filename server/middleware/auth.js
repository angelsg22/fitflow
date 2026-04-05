const jwt = require("jsonwebtoken");
const User = require("../models/User");

const JWT_SECRET = process.env.JWT_SECRET;

async function _verifyAndCheckPassword(token) {
  const payload = jwt.verify(token, JWT_SECRET);
  const user = await User.findById(payload.id).select("passwordChangedAt").lean();
  if (user?.passwordChangedAt) {
    const changedAt = Math.floor(user.passwordChangedAt.getTime() / 1000);
    if (payload.iat <= changedAt) {
      const err = new Error("Sesión inválida. Inicia sesión de nuevo.");
      err.status = 401;
      throw err;
    }
  }
  return payload;
}

async function requireAuth(req, res, next) {
  const token = _extractToken(req);
  if (!token) return res.status(401).json({ error: "No autorizado" });
  try {
    req.user = await _verifyAndCheckPassword(token);
    next();
  } catch (err) {
    console.error("JWT verification failed:", err.message);
    res.status(401).json({ error: err.status === 401 ? err.message : "Token inválido o expirado" });
  }
}

function _extractToken(req) {
  if (req.cookies?.token) return req.cookies.token;
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return null;
}

async function requireAdmin(req, res, next) {
  await requireAuth(req, res, async () => {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ error: "Acceso denegado: se requiere rol de administrador" });
    }
    next();
  });
}

async function optionalAuth(req, res, next) {
  const token = _extractToken(req);
  if (token) {
    try {
      req.user = await _verifyAndCheckPassword(token);
    } catch (err) {
      console.error("Optional JWT verification failed:", err.message);
      // Si el token es inválido o expirado, continúa como invitado (sin req.user)
    }
  }
  next();
}

module.exports = { requireAuth, requireAdmin, optionalAuth };
