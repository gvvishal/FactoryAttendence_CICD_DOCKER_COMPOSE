// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

let db;
connectDB().then((connection) => {
  db = connection;
});

// ✅ Add new attendance
app.post("/attendance", async (req, res) => {
  try {
    const { empId, name, department, shift } = req.body;
    if (!empId || !name) {
      return res.status(400).json({ error: "Employee ID and Name required" });
    }
    await db.execute(
      "INSERT INTO attendance (empId, name, department, shift) VALUES (?, ?, ?, ?)",
      [empId, name, department, shift]
    );
    res.json({ message: "Attendance marked successfully ✅" });
  } catch (err) {
    console.error("Error inserting attendance:", err);
    res.status(500).json({ error: "Failed to mark attendance" });
  }
});

// 📋 Get all attendance
app.get("/attendance", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM attendance ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching records:", err);
    res.status(500).json({ error: "Failed to fetch records" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
