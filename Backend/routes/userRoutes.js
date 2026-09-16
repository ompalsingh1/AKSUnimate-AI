import express from "express";

import {
    getStudents,
    updateStudentStatus,
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Coordinator + Super Admin can view students
router.get(
    "/students",
    protect,
    authorize("admin", "owner"),
    getStudents
);

// Coordinator + Super Admin can enable/disable students
router.patch(
    "/students/:id/status",
    protect,
    authorize("admin", "owner"),
    updateStudentStatus
);

export default router;