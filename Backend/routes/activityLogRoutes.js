import express from "express";
import { getActivityLogs } from "../controllers/activityLogController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Activity logs — Owner only
router.get(
    "/",
    protect,
    authorize("owner"),
    getActivityLogs
);

export default router;
