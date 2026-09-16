import express from "express";

import {
    getCoordinators,
    promoteStudentToCoordinator,
    demoteCoordinatorToStudent,
    createCoordinator,
} from "../controllers/coordinatorController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Super Admin only
router.get(
    "/",
    protect,
    authorize("owner"),
    getCoordinators
);

// Super Admin only
router.patch(
    "/promote/:id",
    protect,
    authorize("owner"),
    promoteStudentToCoordinator
);

// Super Admin only
router.patch(
    "/demote/:id",
    protect,
    authorize("owner"),
    demoteCoordinatorToStudent
);

// Super Admin only
router.post(
    "/",
    protect,
    authorize("owner"),
    createCoordinator
);

export default router;