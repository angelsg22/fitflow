const mongoose = require("mongoose");
const crypto   = require("crypto");

const refreshTokenSchema = new mongoose.Schema({
  userId:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tokenHash: { type: String, required: true, unique: true }, // SHA-256 del token
  expiresAt: { type: Date,   required: true }
});

refreshTokenSchema.index({ userId: 1 });
refreshTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL: MongoDB borra expirados

refreshTokenSchema.statics.hash = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

module.exports = mongoose.model("RefreshToken", refreshTokenSchema);
