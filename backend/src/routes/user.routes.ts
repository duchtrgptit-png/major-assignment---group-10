
import { Router } from "express";

import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";

import {
  protect,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const router = Router();

// ==========================================
// USER - Hồ sơ cá nhân
// ==========================================

// GET /api/users/me
router.get("/me", protect, getMyProfile);

// PUT /api/users/me
router.put("/me", protect, updateMyProfile);

// PATCH /api/users/me/password
router.patch("/me/password", protect, changeMyPassword);

// ==========================================
// ADMIN - Quản lý người dùng
// ==========================================

// Tất cả API quản lý bên dưới yêu cầu quyền Admin
router.use(protect, authorizeRoles("admin"));

// GET /api/users
router.get("/", getUsers);

// GET /api/users/:id
router.get("/:id", getUserById);

// PUT /api/users/:id
router.put("/:id", updateUser);

// DELETE /api/users/:id
router.delete("/:id", deleteUser);

export default router;
