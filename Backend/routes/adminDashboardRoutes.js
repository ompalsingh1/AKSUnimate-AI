import express from "express";
import { getAdminDashboardStats } from "../controllers/adminDashboardController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Super Admin dashboard — Owner only
router.get(
    "/",
    protect,
    authorize("owner"),
    getAdminDashboardStats
);

export default router;