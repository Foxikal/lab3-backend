import express from "express";
import bcrypt from "bcrypt";
import User from "../models/User.js";

const router = express.Router();

// Валідація даних
const validateUser = (data) => {
  if (!data.name || !data.email || !data.password) return "Усі поля обов’язкові!";
  if (data.password.length < 5) return "Пароль занадто короткий!";
  return null;
};

// POST — створення користувача
router.post("/", async (req, res) => {
  const error = validateUser(req.body);
  if (error) return res.status(400).json({ error });

  try {
    // 👉 Хешування пароля
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const newUser = new User({
      ...req.body,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({
      message: "Користувач створений успішно!",
      user: { name: newUser.name, email: newUser.email },
    });
  } catch (err) {
    console.error("Помилка при створенні користувача:", err);
    res.status(500).json({ error: "Помилка при збереженні користувача" });
  }
});

// GET — всі користувачі
router.get("/", async (req, res) => {
  const users = await User.find().select("-password"); // без паролів у відповіді
  res.json(users);
});

export default router;
