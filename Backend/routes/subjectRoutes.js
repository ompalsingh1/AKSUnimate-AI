import express from "express";

import {
    createSubject,
    getSubjects,
    getSubjectsByBranchAndSemester,
    updateSubject,
    deleteSubject,
} from "../controllers/subjectController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Coordinator + Super Admin
router.post(
    "/",
    protect,
    authorize("admin", "owner"),
    createSubject
);

// Coordinator + Super Admin
router.get(
    "/",
    protect,
    authorize("admin", "owner"),
    getSubjects
);

// Students + Coordinator + Super Admin
router.get(
    "/branch/:branchId/semester/:semester",
    protect,
    getSubjectsByBranchAndSemester
);

// Coordinator + Super Admin
router.patch(
    "/:id",
    protect,
    authorize("admin", "owner"),
    updateSubject
);

// Coordinator + Super Admin
router.delete(
    "/:id",
    protect,
    authorize("admin", "owner"),
    deleteSubject
);

export default router;