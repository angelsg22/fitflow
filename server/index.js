require("dotenv").config();
const express = require("express");
const path = require("path");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const { connectDB } = require("./db");
const { requireAdmin } = require("./middleware/auth");

// Validar secretos JWT obligatorios
if (!process.env.JWT_SECRET || !process.env.JWT_REFRESH_SECRET) {
  if (process.env.NODE_ENV === "production") {
    console.error("FATAL: JWT_SECRET y JWT_REFRESH_SECRET son obligatorios en producción.");
    process.exit(1);
  } else {
    console.warn("⚠️  ADVERTENCIA: JWT_SECRET o JWT_REFRESH_SECRET no configurados. Crea un archivo .env con estos valores antes de arrancar.");
  }
}

// Detectar secretos débiles o placeholders
const WEAK_SECRET_PATTERNS = ["dev_secret", "change_me", "CAMBIA_EN_PRODUCCION", "secret", "changeme", "placeholder"];
for (const key of ["JWT_SECRET", "JWT_REFRESH_SECRET"]) {
  const val = process.env[key] || "";
  if (val && WEAK_SECRET_PATTERNS.some(p => val.toLowerCase().includes(p.toLowerCase()))) {
    if (process.env.NODE_ENV === "production") {
      console.error(`FATAL: ${key} parece un placeholder. Genera un secreto seguro antes de desplegar.`);
      process.exit(1);
    } else {
      console.warn(`⚠️  ADVERTENCIA: ${key} parece un placeholder. Genera uno seguro con: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`);
    }
  }
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiados intentos. Espera 15 minutos antes de volver a intentarlo." }
});

const passwordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiados intentos de cambio de contraseña. Espera 15 minutos." }
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Demasiadas solicitudes. Espera 15 minutos." }
});

const app = express();
const PORT = process.env.PORT || 3000;

const isProduction = process.env.NODE_ENV === "production";

// Security headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://cdn.jsdelivr.net"],
      styleSrc: ["'self'", "'unsafe-inline'"], // unsafe-inline requerido por estilos inline del frontend
      imgSrc: ["'self'", "data:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameSrc: ["'none'"],
      ...(isProduction && { upgradeInsecureRequests: [] }),
    },
  },
  hsts: isProduction
    ? { maxAge: 31536000, includeSubDomains: true, preload: true }
    : false,
  crossOriginEmbedderPolicy: false,
}));

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "../public")));

// Rate limiting global en API
app.use("/api/", apiLimiter);

// Rate limiting específico en auth
app.use("/api/auth/login",    authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api/auth/refresh",  authLimiter);
app.use("/api/auth/password", passwordLimiter);

// Rutas públicas
app.use("/api/auth",          require("./routes/auth"));
app.use("/api/routines",      require("./routes/routines"));
app.use("/api/weight-logs",   require("./routes/weightLogs"));
app.use("/api/training-days", require("./routes/trainingDays"));

// Rutas de administrador (protegidas)
app.use("/api/admin", requireAdmin, require("./routes/admin"));

// Páginas especiales
app.get("/admin", requireAdmin, (req, res) => {
  res.sendFile(path.join(__dirname, "../public/admin.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
});

app.get("/settings", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/settings.html"));
});

// Rutas conocidas de la SPA
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Rutas desconocidas → 404
app.get("*", (req, res) => {
  res.status(404).sendFile(path.join(__dirname, "../public/404.html"));
});

// Manejador de errores global
app.use((err, req, res, next) => {
  console.error(err);
  const isDev = process.env.NODE_ENV === "development";
  res.status(500).json({ error: isDev ? (err.message || "Error interno del servidor") : "Error interno del servidor" });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`FitFlow corriendo en http://localhost:${PORT}`);
      console.log(`Panel de admin en http://localhost:${PORT}/admin`);
    });
  })
  .catch(err => {
    console.error("Error al conectar a MongoDB:", err.message);
    process.exit(1);
  });
