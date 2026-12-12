import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  analyzeResume,
  generateInterview,
  generateRoadmap,
  careerChat,
  getHistory
} from "../controllers/aiController.js";

const router = express.Router();

router.use(protect);

router.post("/resume/analyze", analyzeResume);

router.post("/interview", generateInterview);

router.post("/roadmap", generateRoadmap);

router.post("/chat", careerChat);

router.get("/history", getHistory);

export default router;