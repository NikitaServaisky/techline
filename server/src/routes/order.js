import { Router } from "express";
import { submitOrder } from "../controllers/orderController.js";
import { verifyRecaptcha } from "../middleware/verifyCaptcha.js";

const router = Router();
router.post("/", verifyRecaptcha(true, 0.5, "order"), submitOrder);

export default router;
