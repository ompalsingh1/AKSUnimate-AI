import express from "express";
import {
    getPlatformSettings,
    updatePlatformSettings,
} from "../controllers/platformSettingsController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Owner-only platform settings
router.get(
    "/",
    protect,
    authorize("owner"),
    getPlatformSettings
);

router.put(
    "/",
    protect,
    authorize("owner"),
    updatePlatformSettings
);

export default router;