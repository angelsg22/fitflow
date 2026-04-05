const mongoose = require("mongoose");
const crypto = require("crypto");

async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/fitflow";
  await mongoose.connect(uri);
  console.log("MongoDB conectado");
  await seedData();
}

async function seedData() {
  const User = require("./models/User");
  const Routine = require("./models/Routine");

  // Crear admin por defecto si no existe ningún admin
  const adminExists = await User.findOne({ role: "admin" });
  if (!adminExists) {
    const tempPassword = crypto.randomBytes(16).toString("hex");
    await User.create({ username: "admin", password: tempPassword, role: "admin" });
    console.log("════════════════════════════════════════════");
    console.log("  ADMIN CREADO — CAMBIA LA CONTRASEÑA AHORA");
    console.log("  Usuario:    admin");
    console.log(`  Contraseña: ${tempPassword}`);
    console.log("  Generado:  ", new Date().toISOString());
    console.log("════════════════════════════════════════════");
  }

  // Sembrar rutinas de ejemplo si la colección está vacía
  const count = await Routine.countDocuments();
  if (count === 0) {
    await Routine.insertMany([
      {
        name: "Fuerza Cuerpo Completo",
        description: "Entrenamiento completo dirigido a todos los grupos musculares principales.",
        category: "Strength",
        duration: 60,
        difficulty: "Intermediate",
        exercises: [
          { name: "Sentadillas",   sets: 4, reps: 12, rest: 60, notes: "Mantén la espalda recta" },
          { name: "Flexiones",     sets: 3, reps: 15, rest: 45, notes: "Rango completo de movimiento" },
          { name: "Peso Muerto",   sets: 3, reps: 8,  rest: 90, notes: "Movimiento de bisagra de cadera" },
          { name: "Dominadas",     sets: 3, reps: 8,  rest: 60, notes: "Descenso controlado" }
        ]
      },
      {
        name: "Cardio Matutino",
        description: "Sesión de cardio de alta energía para comenzar el día.",
        category: "Cardio",
        duration: 30,
        difficulty: "Beginner",
        exercises: [
          { name: "Saltos de Tijera",    sets: 3, reps: 30, rest: 30, notes: "" },
          { name: "Rodillas Altas",      sets: 3, reps: 40, rest: 30, notes: "Mantén el core activo" },
          { name: "Burpees",             sets: 3, reps: 10, rest: 45, notes: "Movimiento explosivo" },
          { name: "Escaladores",         sets: 3, reps: 20, rest: 30, notes: "" }
        ]
      },
      {
        name: "Core y Flexibilidad",
        description: "Entrenamiento de core enfocado con trabajo de movilidad y flexibilidad.",
        category: "Flexibility",
        duration: 45,
        difficulty: "Beginner",
        exercises: [
          { name: "Plancha",             sets: 3, reps: 1,  rest: 45, notes: "Mantén 45 segundos" },
          { name: "Abdominales Bici",    sets: 3, reps: 20, rest: 30, notes: "" },
          { name: "Elevaciones de Pierna", sets: 3, reps: 15, rest: 30, notes: "Lento y controlado" },
          { name: "Estiramiento Gato-Vaca", sets: 2, reps: 10, rest: 20, notes: "Respira profundo" }
        ]
      }
    ]);
    console.log("Rutinas de ejemplo sembradas");
  }
}

module.exports = { connectDB };
