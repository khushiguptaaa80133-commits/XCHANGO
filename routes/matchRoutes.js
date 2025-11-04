import express from "express";
import User from "../models/User.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const allUsers = await User.find({ _id: { $ne: userId } });

    const matches = allUsers.filter((other) => {
      const teachesMatch = user.wantToLearn.some((s) =>
        other.canTeach.includes(s)
      );
      const learnsMatch = user.canTeach.some((s) =>
        other.wantToLearn.includes(s)
      );
      return teachesMatch && learnsMatch;
    });

    res.json(matches);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
