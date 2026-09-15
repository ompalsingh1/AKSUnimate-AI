import express from "express";

import {
    createBranch,
    getBranches,
    getActiveBranches,
    updateBranch,
    deleteBranch,
} from "../controllers/branchController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Coordinator + Super Admin
router.post(
    "/",
    protect,
    authorize("admin", "owner"),
    createBranch
);

// Coordinator + Super Admin
router.get(
    "/",
    protect,
    authorize("admin", "owner"),
    getBranches
);

// Students can view active branches
router.get(
    "/active",
    protect,
    getActiveBranches
);

// Coordinator + Super Admin
router.patch(
    "/:id",
    protect,
    authorize("admin", "owner"),
    updateBranch
);

// Coordinator + Super Admin
router.delete(
    "/:id",
    protect,
    authorize("admin", "owner"),
    deleteBranch
);

export default router;