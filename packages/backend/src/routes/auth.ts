import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db/database.js";
import { JWT_SECRET } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rate-limit.js";

const router = Router();

router.post("/login", authLimiter, async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: "Username and password required" });
      return;
    }

    const user = db
      .prepare("SELECT * FROM users WHERE username = ?")
      .get(username) as {
      id: number;
      username: string;
      password: string;
      role: string;
    } | undefined;

    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/register", authLimiter, async (req: Request, res: Response) => {
  try {
    const { username, password, role = "user" } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: "Username and password required" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const result = db
        .prepare("INSERT INTO users (username, password, role) VALUES (?, ?, ?)")
        .run(username, hashedPassword, role);

      res.json({
        success: true,
        user: {
          id: result.lastInsertRowid,
          username,
          role,
        },
      });
    } catch (error: any) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        res.status(409).json({ error: "Username already exists" });
        return;
      }
      throw error;
    }
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

