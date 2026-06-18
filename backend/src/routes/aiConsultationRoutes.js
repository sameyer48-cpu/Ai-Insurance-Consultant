import { Router } from "express";
import {
  handleStartConsultation,
  respondToConsultation,
} from "../controllers/aiConsultationController.js";

const router = Router();

router.post("/start", handleStartConsultation);
router.post("/respond", respondToConsultation);

export default router;
