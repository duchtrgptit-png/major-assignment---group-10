import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import type { AuthRequest } from "../middlewares/auth.middleware.ts";

// GET /api/users/me - Lấy thông tin cá nhân của user đang đăng nhập
export const getMyProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Chưa xác thực người dùng." });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy tài khoản." });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error("getMyProfile error:", error);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ khi lấy thông tin hồ sơ." });
  }
};

// PUT /api/users/me - Cập nhật hồ sơ cá nhân (họ tên, số điện thoại)
export const updateMyProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Chưa xác thực người dùng." });
    }

    const { fullName, phone } = req.body as {
      fullName?: string;
      phone?: string;
    };

    const updateData: Record<string, unknown> = {};
    if (typeof fullName === "string") {
      const trimmedName = fullName.trim();
      if (!trimmedName) {
        return res
          .status(400)
          .json({ message: "Họ và tên không được để trống." });
      }
      updateData.fullName = trimmedName;
    }

    if (typeof phone === "string") {
      updateData.phone = phone.trim();
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "Không tìm thấy tài khoản." });
    }

    return res.status(200).json({
      message: "Cập nhật thông tin thành công.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("updateMyProfile error:", error);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ khi cập nhật hồ sơ." });
  }
};

// PATCH /api/users/me/password - Đổi mật khẩu
export const changeMyPassword = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Chưa xác thực người dùng." });
    }

    const { currentPassword, newPassword } = req.body as {
      currentPassword?: string;
      newPassword?: string;
    };

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Vui lòng nhập mật khẩu hiện tại và mật khẩu mới.",
      });
    }

    if (newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "Mật khẩu mới cần ít nhất 6 ký tự." });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy tài khoản." });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Mật khẩu hiện tại không chính xác." });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.status(200).json({ message: "Đổi mật khẩu thành công." });
  } catch (error) {
    console.error("changeMyPassword error:", error);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ khi đổi mật khẩu." });
  }
};

// GET /api/users - Lấy danh sách người dùng
export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    return res.status(200).json({ users });
  } catch (error) {
    console.error("getAllUsers error:", error);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ khi lấy danh sách người dùng." });
  }
};

// GET /api/users/:id - Lấy chi tiết 1 người dùng theo ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const userId = String(req.params.id);
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng." });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("getUserById error:", error);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ hoặc ID người dùng không hợp lệ." });
  }
};