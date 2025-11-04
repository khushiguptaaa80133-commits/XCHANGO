import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  teachSkill: { type: String, required: true },
  learnSkill: { type: String, required: true },
  isAnonymous: { type: Boolean, default: true },
  skillCoins: { type: Number, default: 0 },
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
