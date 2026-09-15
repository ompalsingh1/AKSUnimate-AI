import express from "express";
import upload from "../middleware/uploadMiddleware.js";

import {
    createResource,
    getResources,
    getResourcesBySubject,
    getResourcesByType,
    updateResource,
    deleteResource,
} from "../controllers/resourceController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Coordinator + Super Admin
router.post(
    "/",
    protect,
    authorize("admin", "owner"),
    upload.single("file"),
    createResource
);

// Coordinator + Super Admin
router.get(
    "/",
    protect,
    authorize("admin", "owner"),
    getResources
);

// Students + Coordinator + Super Admin
router.get(
    "/subject/:subjectId",
    protect,
    getResourcesBySubject
);

// Students + Coordinator + Super Admin
router.get(
    "/subject/:subjectId/type/:type",
    protect,
    getResourcesByType
);

// Coordinator + Super Admin
router.patch(
    "/:id",
    protect,
    authorize("admin", "owner"),
    upload.single("file"),
    updateResource
);

// Coordinator + Super Admin
router.delete(
    "/:id",
    protect,
    authorize("admin", "owner"),
    deleteResource
);

export default router;