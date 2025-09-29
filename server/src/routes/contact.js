import { Router } from "express";
import { submitContact } from "../controllers/contactController.js";
import { verifyRecaptcha } from "../middleware/verifyCaptcha.js";

const router = Router();
router.post("/", verifyRecaptcha(true, 0.5, "contact"), submitContact);

export default router;
