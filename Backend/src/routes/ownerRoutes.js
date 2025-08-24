import express from "express";
import { authMiddleware, authorize } from "../middlewares/authMiddleware.js";
import getDashboard from "../controllers/ownerController.js";

const router = express.Router();

router.use(authMiddleware, authorize("owner"));

router.get("/dashboard", getDashboard);

export default router;
