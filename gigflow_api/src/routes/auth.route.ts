import { Router } from "express";
import {
  login,
  me,
  refreshToken,
  register,
  updateProfile,
} from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", authenticate, refreshToken);
router.get("/me", authenticate, me);
router.patch("/me", authenticate, updateProfile);

export default router;
