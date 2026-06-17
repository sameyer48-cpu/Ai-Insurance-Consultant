import { Router } from "express";
import {
  startMockConsultation,
  respondToConsultation,
} from "../controllers/aiConsultationController.js";

const router = Router();

router.post("/start", startMockConsultation);
router.post("/respond", respondToConsultation);

export default router;
