import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
app.use(express.json());
app.use(cors());

// --- MongoDB connection ---
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/skillex";

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// --- User Schema ---
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  canTeach: [String],
  wantToLearn: [String],
});

const User = mongoose.model("User", userSchema);

// --- Matching Route ---
app.post("/api/match", async (req, res) => {
  try {
    const { userId } = req.body;
    console.log("🔍 Received userId:", userId);

    const user = await User.findById(new mongoose.Types.ObjectId(userId));
    if (!user) {
      console.log("❌ User not found in DB");
      const allUsers = await User.find({});
      console.log("📋 Existing user IDs:", allUsers.map((u) => u._id.toString()));
      return res.status(404).json({ message: "User not found" });
    }

    const allUsers = await User.find({ _id: { $ne: user._id } });
    const matches = allUsers.filter((other) => {
      const teachesMatch = user.wantToLearn.some((s) => other.canTeach.includes(s));
      const learnsMatch = user.canTeach.some((s) => other.wantToLearn.includes(s));
      return teachesMatch && learnsMatch;
    });

    console.log("🎯 Matches found:", matches.map((m) => m.name));
    res.json(matches);
  } catch (err) {
    console.error("❌ Error in /api/match:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// --- Seed Users Route ---
app.get("/api/seed", async (req, res) => {
  try {
    const sampleUsers = [
      { name: "Khushi", email: "khushi@example.com", canTeach: ["Java", "C++"], wantToLearn: ["Canva", "UI Design"] },
      { name: "Riya", email: "riya@example.com", canTeach: ["Canva", "UI Design"], wantToLearn: ["Java"] },
      { name: "Aarav", email: "aarav@example.com", canTeach: ["Python", "Machine Learning"], wantToLearn: ["C++"] },
      { name: "Neha", email: "neha@example.com", canTeach: ["React", "Canva"], wantToLearn: ["JavaScript", "UI Design"] },
    ];

    await User.deleteMany();
    await User.insertMany(sampleUsers);

    res.json({ message: "✅ Sample users added successfully!", users: sampleUsers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to seed users" });
  }
});

// --- Default Route ---
app.get("/", (req, res) => {
  res.send("🚀 XCHANGO Backend API is running!");
});

// ✅ Create HTTP + Socket.io Server
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all origins (Netlify frontend will connect fine)
    methods: ["GET", "POST"],
  },
});

// ✅ Handle Socket Connections
io.on("connection", (socket) => {
  console.log("⚡ User connected:", socket.id);

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`👥 User joined room: ${roomId}`);
  });

  socket.on("send_message", (data) => {
    console.log("📩 Message received:", data);
    socket.to(data.room).emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });
});

// ✅ Dynamic PORT for Render or Local
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
