import mongoose from "mongoose";

const MasterPlayerSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },   // ✅ 130
  name: { type: String, required: true },
  league: { type: String, required: true },             // ✅ World Legends
  club: { type: String, required: true },
  position: { type: String, required: true },           // ✅ DF, FW
  rating: { type: Number, required: true },
  rarity: { type: String, required: true },             // ✅ Epic
  minStamina: { type: Number, required: true },
  maxStamina: { type: Number, required: true },
  image: { type: String, required: true },               // ✅ /players/130.png
  packs: { type: [String], default: [] }
}, {
  timestamps: true,
  collection: "players"     // ✅ บังคับใช้ collection เดิม
});

export default mongoose.models.MasterPlayer ||
  mongoose.model("MasterPlayer", MasterPlayerSchema);
