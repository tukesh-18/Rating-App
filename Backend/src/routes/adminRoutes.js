import express from "express";
import { authMiddleware, authorize } from "../middlewares/authMiddleware.js";
import {
    dashboard,
    addUser,
    addStore,
    getStores,
    getUsers,
} from "../controllers/adminController.js";

const router = express.Router();

router.use(authMiddleware, authorize("admin"));

router.get("/dashboard", dashboard);
router.post("/add-user", addUser);
router.post("/add-store", addStore);
router.get("/stores", getStores);
router.get("/users", getUsers);

export default router;