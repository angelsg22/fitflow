require("dotenv").config();
const express = require("express");
const path = require("path");
const { connectDB } = require("./db");
const { requireAdmin } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Rutas públicas
app.use("/api/auth",    require("./routes/auth"));
app.use("/api/routines", require("./routes/routines"));

// Rutas de administrador (protegidas)
app.use("/api/admin", requireAdmin, require("./routes/admin"));

// Páginas especiales
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/admin.html"));
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
});

app.get("/settings", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/settings.html"));
});

// SPA fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Manejador de errores global
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Error interno del servidor" });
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
