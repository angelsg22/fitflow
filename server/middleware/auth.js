const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No autorizado" });
  }
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || "fitflow_secret");
    next();
  } catch {
    res.status(401).json({ error: "Token inválido o expirado" });
  }
}

function requireAdmin(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ error: "Acceso denegado: se requiere rol de administrador" });
    }
    next();
  });
}

module.exports = { requireAuth, requireAdmin };
