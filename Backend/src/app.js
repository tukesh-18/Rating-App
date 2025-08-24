import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Sequelize from "./config/db.js";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import ownerRoutes from "./routes/ownerRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/owners", ownerRoutes);

// Database sync
Sequelize.sync({ alter: true }) // { force: true } drops and recreates tables
  .then(() => console.log("✅ Database & tables synced"))
  .catch(err => console.error("❌ Error syncing DB:", err));

// Health check route
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});

export default app;
