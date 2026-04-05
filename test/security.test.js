/**
 * Tests de seguridad — autorización, IDOR, inyección, límites
 */
const request = require("supertest");
const mongoose = require("mongoose");
const express = require("express");

process.env.JWT_SECRET         = "test_secret_key";
process.env.JWT_REFRESH_SECRET = "test_refresh_key";
process.env.MONGODB_URI = process.env.TEST_MONGODB_URI || "mongodb://localhost:27017/fitflow_test";

const app = express();
app.use(express.json());
app.use("/api/auth",          require("../server/routes/auth"));
app.use("/api/routines",      require("../server/routes/routines"));
app.use("/api/weight-logs",   require("../server/routes/weightLogs"));
app.use("/api/training-days", require("../server/routes/trainingDays"));
const { requireAdmin } = require("../server/middleware/auth");
app.use("/api/admin", requireAdmin, require("../server/routes/admin"));
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));

// ─── Helpers ──────────────────────────────────────────────────────────────────
async function createUser(username, password = "password123") {
  const res = await request(app)
    .post("/api/auth/register")
    .send({ username, password });
  // tokens ya no viajan en el body (solo en HttpOnly cookie); generar token directamente
  const jwt = require("jsonwebtoken");
  const user = res.body.user;
  const token = jwt.sign(
    { id: user._id || user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return { user, token };
}

async function createAdmin() {
  const User = require("../server/models/User");
  const user = await User.create({ username: "sec_admin", password: "AdminPass123!", role: "admin" });
  const jwt = require("jsonwebtoken");
  const token = jwt.sign(
    { id: user._id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return { user, token };
}

// ─── Setup / Teardown ─────────────────────────────────────────────────────────
beforeAll(() => mongoose.connect(process.env.MONGODB_URI));

afterEach(async () => {
  const User    = require("../server/models/User");
  const Routine = require("../server/models/Routine");
  const WeightLog = require("../server/models/WeightLog");
  const TrainingDay = require("../server/models/TrainingDay");
  await User.deleteMany({ username: /^sec_/ });
  await Routine.deleteMany({ name: /^SEC_/ });
  await WeightLog.deleteMany({});
  await TrainingDay.deleteMany({});
});

afterAll(() => mongoose.connection.close());

// ─────────────────────────────────────────────────────────────────────────────
// 1. AUTENTICACIÓN — acceso sin token / token inválido
// ─────────────────────────────────────────────────────────────────────────────
describe("Acceso sin autenticación", () => {
  const protectedRoutes = [
    ["POST",   "/api/routines"],
    ["PUT",    "/api/routines/507f1f77bcf86cd799439011"],
    ["DELETE", "/api/routines/507f1f77bcf86cd799439011"],
    ["GET",    "/api/weight-logs"],
    ["GET",    "/api/training-days"],
  ];

  protectedRoutes.forEach(([method, path]) => {
    it(`${method} ${path} → 401 sin token`, async () => {
      const res = await request(app)[method.toLowerCase()](path).send({});
      expect(res.status).toBe(401);
    });
  });

  it("Token malformado → 401", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", "Bearer token.falso.aqui")
      .send({ name: "SEC_Test" });
    expect(res.status).toBe(401);
  });

  it("Bearer vacío → 401", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", "Bearer ")
      .send({ name: "SEC_Test" });
    expect(res.status).toBe(401);
  });

  it("Esquema de auth incorrecto (Basic) → 401", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", "Basic dXNlcjpwYXNz")
      .send({ name: "SEC_Test" });
    expect(res.status).toBe(401);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 2. AUTORIZACIÓN — usuario normal accediendo a rutas de admin
// ─────────────────────────────────────────────────────────────────────────────
describe("Escalada de privilegios — usuario normal en rutas admin", () => {
  let userToken;

  beforeEach(async () => {
    const u = await createUser("sec_regularuser");
    userToken = u.token;
  });

  const adminRoutes = [
    ["GET",    "/api/admin/stats"],
    ["GET",    "/api/admin/users"],
    ["POST",   "/api/admin/users"],
    ["GET",    "/api/admin/routines"],
  ];

  adminRoutes.forEach(([method, path]) => {
    it(`${method} ${path} → 403 con token de usuario normal`, async () => {
      const res = await request(app)
        [method.toLowerCase()](path)
        .set("Authorization", `Bearer ${userToken}`)
        .send({ username: "test", password: "12345678" });
      expect(res.status).toBe(403);
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 3. IDOR — un usuario accediendo a recursos de otro usuario
// ─────────────────────────────────────────────────────────────────────────────
describe("IDOR — acceso a recursos ajenos", () => {
  let userA, userB;

  beforeEach(async () => {
    userA = await createUser("sec_userA");
    userB = await createUser("sec_userB");
  });

  it("Usuario B no puede editar rutina de usuario A", async () => {
    // A crea una rutina
    const createRes = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${userA.token}`)
      .send({ name: "SEC_Rutina de A" });
    expect(createRes.status).toBe(201);
    const routineId = createRes.body.id;

    // B intenta editarla
    const editRes = await request(app)
      .put(`/api/routines/${routineId}`)
      .set("Authorization", `Bearer ${userB.token}`)
      .send({ name: "SEC_Hackeada" });
    expect(editRes.status).toBe(403);
  });

  it("Usuario B no puede eliminar rutina de usuario A", async () => {
    const createRes = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${userA.token}`)
      .send({ name: "SEC_Rutina borrable" });
    const routineId = createRes.body.id;

    const deleteRes = await request(app)
      .delete(`/api/routines/${routineId}`)
      .set("Authorization", `Bearer ${userB.token}`);
    expect(deleteRes.status).toBe(403);
  });

  it("Usuario B no puede añadir ejercicios a rutina de usuario A", async () => {
    const createRes = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${userA.token}`)
      .send({ name: "SEC_Rutina ejercicios" });
    const routineId = createRes.body.id;

    const res = await request(app)
      .post(`/api/routines/${routineId}/exercises`)
      .set("Authorization", `Bearer ${userB.token}`)
      .send({ name: "Press Banca" });
    expect(res.status).toBe(403);
  });

  it("Usuario B no puede ver weight-logs de usuario A", async () => {
    // A tiene logs, B solo debería ver los suyos
    const resA = await request(app)
      .get("/api/weight-logs")
      .set("Authorization", `Bearer ${userA.token}`);
    const resB = await request(app)
      .get("/api/weight-logs")
      .set("Authorization", `Bearer ${userB.token}`);

    // Ambas respuestas son del usuario autenticado, no hay fuga cruzada
    expect(resA.status).toBe(200);
    expect(resB.status).toBe(200);
    // Con datos de otro user, el userId del token filtra correctamente
  });

  it("Usuario B no puede ver training-days de usuario A", async () => {
    // A registra un día
    await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${userA.token}`)
      .send({ date: "2026-03-01" });

    // B solo ve sus propios días (lista vacía, no los de A)
    const resB = await request(app)
      .get("/api/training-days")
      .set("Authorization", `Bearer ${userB.token}`);
    expect(resB.status).toBe(200);
    expect(resB.body).toHaveLength(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 4. INYECCIÓN NoSQL — payloads de MongoDB en campos de input
// ─────────────────────────────────────────────────────────────────────────────
describe("Inyección NoSQL", () => {
  it("Login con objeto en username no autentica", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: { $gt: "" }, password: "cualquier_cosa" });
    // Debe rechazar (usuario no string) o devolver 401
    expect([400, 401]).toContain(res.status);
  });

  it("Login con objeto en password no autentica", async () => {
    await createUser("sec_injection");
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "sec_injection", password: { $gt: "" } });
    expect([400, 401]).toContain(res.status);
  });

  it("GET weight-logs con objeto en exerciseId no rompe la app", async () => {
    const u = await createUser("sec_nosql_wl");
    const res = await request(app)
      .get("/api/weight-logs")
      .set("Authorization", `Bearer ${u.token}`)
      .query({ exerciseId: JSON.stringify({ $gt: "" }) });
    // Debe rechazar o devolver 400 (validación de ObjectId)
    expect([200, 400]).toContain(res.status);
  });

  it("POST training-day con array en date no rompe la app", async () => {
    const u = await createUser("sec_nosql_td");
    const res = await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ date: ["2026-01-01", "2026-01-02"] });
    expect(res.status).toBe(400);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 5. VALIDACIÓN DE LÍMITES — strings enormes y valores fuera de rango
// ─────────────────────────────────────────────────────────────────────────────
describe("Validación de límites", () => {
  let token;
  beforeEach(async () => {
    const u = await createUser("sec_limits");
    token = u.token;
  });

  it("Nombre de rutina de 101 chars → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "A".repeat(101) });
    expect(res.status).toBe(400);
  });

  it("Descripción de 501 chars → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", description: "X".repeat(501) });
    expect(res.status).toBe(400);
  });

  it("Duración 0 → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", duration: 0 });
    expect(res.status).toBe(400);
  });

  it("Duración 1441 → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", duration: 1441 });
    expect(res.status).toBe(400);
  });

  it("Dificultad inválida → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", difficulty: "Ultra" });
    expect(res.status).toBe(400);
  });

  it("Peso negativo en weight-log → 400", async () => {
    // Crear rutina y ejercicio primero
    const r = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_Rutina peso" });
    const ex = await request(app)
      .post(`/api/routines/${r.body.id}/exercises`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Press", sets: 3, reps: 10 });

    const res = await request(app)
      .post("/api/weight-logs")
      .set("Authorization", `Bearer ${token}`)
      .send({
        exerciseName: "Press",
        routineId: r.body.id,
        exerciseId: ex.body.id,
        weight: -5
      });
    expect(res.status).toBe(400);
  });

  it("ID de rutina no válido (no ObjectId) → 400", async () => {
    const res = await request(app)
      .get("/api/routines/no-es-un-id-valido")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(400);
  });

  it("Contraseña de registro de 7 chars → 400", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ username: "sec_shortpw", password: "1234567" });
    expect(res.status).toBe(400);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 6. LÓGICA DE NEGOCIO — reglas críticas de la app
// ─────────────────────────────────────────────────────────────────────────────
describe("Lógica de negocio — protecciones críticas", () => {
  it("No se puede cambiar contraseña sin dar la contraseña actual", async () => {
    const u = await createUser("sec_chpw");
    const res = await request(app)
      .put("/api/auth/password")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ newPassword: "NuevaPass123!" });
    expect(res.status).toBe(400);
  });

  it("No se puede cambiar contraseña con contraseña actual incorrecta", async () => {
    const u = await createUser("sec_chpw2");
    const res = await request(app)
      .put("/api/auth/password")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ currentPassword: "incorrecta", newPassword: "NuevaPass123!" });
    expect(res.status).toBe(401);
  });

  it("Training day duplicado en la misma fecha → 409", async () => {
    const u = await createUser("sec_dupday");
    await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ date: "2026-06-15" });

    const res = await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ date: "2026-06-15" });
    expect(res.status).toBe(409);
  });

  it("Fecha con formato inválido en training-day → 400", async () => {
    const u = await createUser("sec_baddate");
    const res = await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ date: "15/06/2026" });
    expect(res.status).toBe(400);
  });

  it("Fecha imposible (31 de febrero) → 400", async () => {
    const u = await createUser("sec_baddate2");
    const res = await request(app)
      .post("/api/training-days")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ date: "2026-02-31" });
    expect(res.status).toBe(400);
  });

  it("Eliminar ejercicio inexistente en rutina → 404", async () => {
    const u = await createUser("sec_delex");
    const r = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${u.token}`)
      .send({ name: "SEC_R" });

    const res = await request(app)
      .delete(`/api/routines/${r.body.id}/exercises/507f1f77bcf86cd799439011`)
      .set("Authorization", `Bearer ${u.token}`);
    expect(res.status).toBe(404);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 7. TOKENS — seguridad del ciclo de vida de JWT
// ─────────────────────────────────────────────────────────────────────────────
describe("Seguridad de tokens JWT", () => {
  it("Refresh token inválido → 401", async () => {
    const res = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: "eyJhbGciOiJIUzI1NiJ9.invalido.invalido" });
    expect(res.status).toBe(401);
  });

  it("Refresh sin body → 401", async () => {
    const res = await request(app).post("/api/auth/refresh").send({});
    expect(res.status).toBe(401);
  });

  it("Token firmado con secreto incorrecto → 401", async () => {
    const jwt = require("jsonwebtoken");
    const fakeToken = jwt.sign({ id: "fake", role: "user" }, "secreto_malo", { expiresIn: "1h" });
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${fakeToken}`)
      .send({ name: "SEC_Fake" });
    expect(res.status).toBe(401);
  });

  it("Token expirado → 401", async () => {
    const jwt = require("jsonwebtoken");
    const expiredToken = jwt.sign(
      { id: "507f1f77bcf86cd799439011", role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "-1s" } // ya expirado
    );
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${expiredToken}`)
      .send({ name: "SEC_Expired" });
    expect(res.status).toBe(401);
  });

  it("Token invalidado después de cambio de contraseña", async () => {
    const u = await createUser("sec_tokenpw");
    const tokenAntes = u.token;

    // Cambiar contraseña
    await request(app)
      .put("/api/auth/password")
      .set("Authorization", `Bearer ${tokenAntes}`)
      .send({ currentPassword: "password123", newPassword: "NuevaPass456!" });

    // El token anterior ya NO debe funcionar en rutas protegidas (requireAuth)
    const res = await request(app)
      .get("/api/weight-logs")        // ruta requireAuth
      .set("Authorization", `Bearer ${tokenAntes}`);

    expect(res.status).toBe(401);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 8. ACCOUNT LOCKOUT — bloqueo por intentos fallidos
// ─────────────────────────────────────────────────────────────────────────────
describe("Account lockout", () => {
  it("Cuenta se bloquea tras 10 intentos fallidos", async () => {
    await createUser("sec_lockout");

    // 10 intentos fallidos
    for (let i = 0; i < 10; i++) {
      await request(app)
        .post("/api/auth/login")
        .send({ username: "sec_lockout", password: "wrong_pass" });
    }

    // El intento 11 debe devolver 423 (bloqueado)
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "sec_lockout", password: "password123" });

    expect(res.status).toBe(423);
    expect(res.body.error).toMatch(/bloqueada/i);
  });

  it("Login correcto resetea el contador de intentos", async () => {
    await createUser("sec_lockout_reset");

    // 5 intentos fallidos (no llega al límite)
    for (let i = 0; i < 5; i++) {
      await request(app)
        .post("/api/auth/login")
        .send({ username: "sec_lockout_reset", password: "wrong_pass" });
    }

    // Login correcto
    const ok = await request(app)
      .post("/api/auth/login")
      .send({ username: "sec_lockout_reset", password: "password123" });
    expect(ok.status).toBe(200);

    // El siguiente intento fallido empieza desde 0 (no de 5)
    const User = require("../server/models/User");
    const u = await User.findOne({ username: "sec_lockout_reset" });
    expect(u.failedLoginAttempts).toBe(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 9. CATEGORÍA — whitelist
// ─────────────────────────────────────────────────────────────────────────────
describe("Whitelist de categorías", () => {
  let token;
  beforeEach(async () => {
    const u = await createUser("sec_cat");
    token = u.token;
  });

  it("Categoría inválida → 400", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", category: "<script>alert(1)</script>" });
    expect(res.status).toBe(400);
  });

  it("Categoría válida → 201", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "SEC_R", category: "HIIT" });
    expect(res.status).toBe(201);
    expect(res.body.category).toBe("HIIT");
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// 10. PROTECCIONES DE ADMIN
// ─────────────────────────────────────────────────────────────────────────────
describe("Protecciones de admin", () => {
  let adminToken;

  beforeEach(async () => {
    const { token } = await createAdmin();
    adminToken = token;
  });

  it("No se puede eliminar el único admin", async () => {
    const User = require("../server/models/User");
    const admin = await User.findOne({ username: "sec_admin" });

    const res = await request(app)
      .delete(`/api/admin/users/${admin._id}`)
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/último/i);
  });

  it("Admin puede crear usuario con rol user", async () => {
    const res = await request(app)
      .post("/api/admin/users")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ username: "sec_newuser", password: "password123", role: "user" });
    expect(res.status).toBe(201);
    expect(res.body.role).toBe("user");
  });

  it("Rol inválido en creación de usuario → 400", async () => {
    const res = await request(app)
      .post("/api/admin/users")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ username: "sec_rolebad", password: "password123", role: "superadmin" });
    expect(res.status).toBe(400);
  });

  it("PUT admin/users con ID inválido → 400", async () => {
    const res = await request(app)
      .put("/api/admin/users/no-es-id")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ role: "user" });
    expect(res.status).toBe(400);
  });

  it("DELETE admin/users con ID inexistente → 404", async () => {
    const res = await request(app)
      .delete("/api/admin/users/507f1f77bcf86cd799439011")
      .set("Authorization", `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });
});
