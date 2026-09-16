import express from "express";
import { getPublicConfig } from "../controllers/configController.js";

const router = express.Router();

// Public platform branding
router.get("/", getPublicConfig);

export default router;