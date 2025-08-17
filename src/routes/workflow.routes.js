import express from "express";
import { createWorkflow, approveWorkflow } from "../controllers/workflow.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

export const workflowRoutes = express.Router();

workflowRoutes.post("/", protect, authorize("manager"), createWorkflow);
workflowRoutes.put("/:id/approve", protect, authorize("admin"), approveWorkflow);