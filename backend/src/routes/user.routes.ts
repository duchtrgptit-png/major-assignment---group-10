import { Router } from "express";
import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
  getAllUsers,
  getUserById,
} from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = Router();

// Hồ sơ cá nhân (yêu cầu đăng nhập qua JWT)
router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);
router.patch("/me/password", protect, changeMyPassword);

// Danh sách & chi tiết user
router.get("/", protect, getAllUsers);
router.get("/:id", protect, getUserById);

export default router;