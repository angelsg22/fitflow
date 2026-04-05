const request = require("supertest");
const mongoose = require("mongoose");
const express = require("express");

process.env.JWT_SECRET = "test_secret_key";
process.env.JWT_REFRESH_SECRET = "test_refresh_key";
process.env.MONGODB_URI = process.env.TEST_MONGODB_URI || "mongodb://localhost:27017/fitflow_test";

const authRouter = require("../server/routes/auth");
const routinesRouter = require("../server/routes/routines");

const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/routines", routinesRouter);
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

let token;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const res = await request(app)
    .post("/api/auth/register")
    .send({ username: "test_routines_user", password: "password123" });
  // tokens ya no viajan en el body; generamos el JWT directamente para los tests
  const jwt = require("jsonwebtoken");
  const user = res.body.user;
  token = jwt.sign(
    { id: user._id || user.id, username: user.username, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
});

afterEach(async () => {
  const Routine = require("../server/models/Routine");
  await Routine.deleteMany({ name: /^TEST_/ });
});

afterAll(async () => {
  const User = require("../server/models/User");
  await User.deleteMany({ username: "test_routines_user" });
  await mongoose.connection.close();
});

describe("POST /api/routines", () => {
  it("crea una rutina correctamente", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "TEST_Rutina", difficulty: "Beginner", duration: 30 });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("TEST_Rutina");
  });

  it("rechaza nombre vacío", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "", difficulty: "Beginner" });

    expect(res.status).toBe(400);
  });

  it("rechaza dificultad inválida", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "TEST_Rutina", difficulty: "Ultra" });

    expect(res.status).toBe(400);
  });

  it("rechaza duración fuera de rango", async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "TEST_Rutina", duration: 9999 });

    expect(res.status).toBe(400);
  });

  it("requiere autenticación", async () => {
    const res = await request(app)
      .post("/api/routines")
      .send({ name: "TEST_Sin auth" });

    expect(res.status).toBe(401);
  });
});

describe("GET /api/routines", () => {
  it("devuelve estructura paginada", async () => {
    const res = await request(app).get("/api/routines");

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("data");
    expect(res.body).toHaveProperty("total");
    expect(res.body).toHaveProperty("page");
    expect(res.body).toHaveProperty("pages");
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe("Ejercicios en rutina", () => {
  let routineId;

  beforeEach(async () => {
    const res = await request(app)
      .post("/api/routines")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "TEST_Con ejercicios" });
    routineId = res.body.id;
  });

  it("añade un ejercicio a la rutina", async () => {
    const res = await request(app)
      .post(`/api/routines/${routineId}/exercises`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Sentadillas", sets: 4, reps: 12 });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Sentadillas");
  });

  it("rechaza ejercicio sin nombre", async () => {
    const res = await request(app)
      .post(`/api/routines/${routineId}/exercises`)
      .set("Authorization", `Bearer ${token}`)
      .send({ sets: 3 });

    expect(res.status).toBe(400);
  });
});
