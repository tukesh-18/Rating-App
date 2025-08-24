import express from "express";
import { authMiddleware, authorize } from "../middlewares/authMiddleware.js";
import {
    updatePassword,
    getStores,
    rateStore,
} from "../controllers/userController.js";

const router = express.Router();

router.use(authMiddleware, authorize("user"));

router.put("/update-password", updatePassword);
router.get("/stores", getStores);
router.post("/rate", rateStore);

export default router;