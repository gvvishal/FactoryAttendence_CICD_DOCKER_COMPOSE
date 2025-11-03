import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    // Step 1: Connect without selecting a DB (to create one if needed)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    await connection.end();

    // Step 2: Connect again — now to the actual DB
    const db = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
    });

    // Step 3: Create attendance table if not exists
    await db.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        empId VARCHAR(50),
        name VARCHAR(100),
        department VARCHAR(100),
        shift VARCHAR(50),
        time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Connected to MySQL & ensured attendance table exists");
    return db;
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1); // Exit if 
    // DB fails
  }
};
