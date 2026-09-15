import express from "express";

import {
    createNotice,
    getPublishedNotices,
    getAllNotices,
    updateNotice,
    deleteNotice,
} from "../controllers/noticeController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Coordinator + Super Admin can post notices
router.post(
    "/",
    protect,
    authorize("admin", "owner"),
    createNotice
);

// Students + Coordinators + Super Admin can view relevant published notices
router.get(
    "/",
    protect,
    getPublishedNotices
);

// Coordinator + Super Admin can view all notices
router.get(
    "/all",
    protect,
    authorize("admin", "owner"),
    getAllNotices
);

// Coordinator + Super Admin can update notices
router.patch(
    "/:id",
    protect,
    authorize("admin", "owner"),
    updateNotice
);

// Coordinator + Super Admin can delete notices
router.delete(
    "/:id",
    protect,
    authorize("admin", "owner"),
    deleteNotice
);

export default router;