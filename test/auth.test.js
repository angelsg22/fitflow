const request = require("supertest");
const mongoose = require("mongoose");
const express = require("express");

// Setup mínimo para tests sin levantar servidor completo
process.env.JWT_SECRET = "test_secret_key";
process.env.JWT_REFRESH_SECRET = "test_refresh_key";
process.env.MONGODB_URI = process.env.TEST_MONGODB_URI || "mongodb://localhost:27017/fitflow_test";

const cookieParser = require("cookie-parser");
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", require("../server/routes/auth"));
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

beforeAll(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
});

afterEach(async () => {
  const User = require("../server/models/User");
  await User.deleteMany({ username: /^test_/ });
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("POST /api/auth/register", () => {
  it("registra un usuario nuevo correctamente", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ username: "test_user1", password: "password123" });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("user");
    expect(res.body.user.username).toBe("test_user1");
    expect(res.body.user).not.toHaveProperty("password");
  });

  it("rechaza contraseña menor de 8 caracteres", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({ username: "test_user2", password: "short" });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("rechaza username duplicado", async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ username: "test_dup", password: "password123" });

    const res = await request(app)
      .post("/api/auth/register")
      .send({ username: "test_dup", password: "password123" });

    expect(res.status).toBe(400);
  });

  it("rechaza request sin campos", async () => {
    const res = await request(app).post("/api/auth/register").send({});
    expect(res.status).toBe(400);
  });
});

describe("POST /api/auth/login", () => {
  beforeEach(async () => {
    await request(app)
      .post("/api/auth/register")
      .send({ username: "test_login", password: "password123" });
  });

  it("hace login con credenciales correctas", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "test_login", password: "password123" });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("user");
    // tokens viajan solo en HttpOnly cookies, no en el body
    expect(res.headers["set-cookie"]).toBeDefined();
  });

  it("rechaza credenciales incorrectas", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "test_login", password: "wrong_pass" });

    expect(res.status).toBe(401);
  });

  it("rechaza usuario inexistente", async () => {
    const res = await request(app)
      .post("/api/auth/login")
      .send({ username: "test_noexiste", password: "password123" });

    expect(res.status).toBe(401);
  });
});

describe("POST /api/auth/refresh", () => {
  it("emite nuevo token con refresh token válido", async () => {
    const reg = await request(app)
      .post("/api/auth/register")
      .send({ username: "test_refresh", password: "password123" });

    // El refresh token viaja en cookie HttpOnly; extraerlo del header Set-Cookie
    const cookies = reg.headers["set-cookie"] || [];
    const refreshCookieEntry = cookies.find(c => c.startsWith("refreshToken="));
    const refreshToken = refreshCookieEntry
      ? refreshCookieEntry.split(";")[0].replace("refreshToken=", "")
      : null;

    const res = await request(app)
      .post("/api/auth/refresh")
      .set("Cookie", `refreshToken=${refreshToken}`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("ok", true);
  });

  it("rechaza refresh token inválido", async () => {
    const res = await request(app)
      .post("/api/auth/refresh")
      .send({ refreshToken: "token_falso" });

    expect(res.status).toBe(401);
  });
});
