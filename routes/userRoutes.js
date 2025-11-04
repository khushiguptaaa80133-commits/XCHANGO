import express from "express";
import User from "../models/userModel.js";

const router = express.Router();

// POST - create new user
router.post("/register", async (req, res) => {
  try {
    const { username, teachSkill, learnSkill } = req.body;
    const newUser = await User.create({ username, teachSkill, learnSkill });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - fetch all users
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

export default router;
