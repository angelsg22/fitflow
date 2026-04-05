const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30,
    match: [/^[a-zA-Z0-9_.-]+$/, "El nombre de usuario solo puede contener letras, números, guiones y puntos"]
  },
  password:          { type: String, required: true },
  role:              { type: String, enum: ["admin", "user"], default: "user" },
  passwordChangedAt:   { type: Date, default: null },
  failedLoginAttempts: { type: Number, default: 0 },
  lockedUntil:         { type: Date, default: null },
  createdAt:           { type: Date, default: Date.now }
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
  // Registrar cuándo cambió la contraseña (saltar en la creación inicial)
  if (!this.isNew) this.passwordChangedAt = new Date();
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

userSchema.set("toJSON", {
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    delete ret.password;
    return ret;
  }
});

module.exports = mongoose.model("User", userSchema);
