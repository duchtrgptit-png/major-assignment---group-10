
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";

import User, { type UserRole } from "../models/user.model.js";

export interface AuthPayload {
  id: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}

export interface CurrentUser {
  id: string;
  role: UserRole;
}

// ==========================================
// PROTECT - Xác thực JWT và tài khoản
// ==========================================

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        message: "Không có token, từ chối truy cập",
      });
      return;
    }

    const token = authHeader.slice(7).trim();
    const secret = process.env.JWT_SECRET;

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Token không hợp lệ",
      });
      return;
    }

    if (!secret) {
      res.status(500).json({
        success: false,
        message: "Thiếu cấu hình JWT_SECRET",
      });
      return;
    }

    const decoded = jwt.verify(token, secret);

    if (
      typeof decoded !== "object" ||
      decoded === null ||
      typeof decoded.id !== "string" ||
      !mongoose.isValidObjectId(decoded.id) ||
      (decoded.role !== "user" && decoded.role !== "admin")
    ) {
      res.status(401).json({
        success: false,
        message: "Payload Token không hợp lệ",
      });
      return;
    }

    // Kiểm tra tài khoản còn tồn tại trong MongoDB
    const user = await User.findById(decoded.id).select("_id role");

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Tài khoản không tồn tại hoặc đã bị xóa",
      });
      return;
    }

    // Lấy role mới nhất từ Database
    req.user = {
      id: user._id.toString(),
      role: user.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({
        success: false,
        message: "Token không hợp lệ hoặc đã hết hạn",
      });
      return;
    }

    next(error);
  }
};

// ==========================================
// AUTHORIZE ROLES
// ==========================================

export const authorizeRoles = (...roles: UserRole[]) => {
  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "Bạn không có quyền thực hiện thao tác này",
      });
      return;
    }

    next();
  };
};

// ==========================================
// REQUIRE USER
// ==========================================

export const requireUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  protect(req as AuthRequest, res, () => {
    const authReq = req as AuthRequest;

    if (!authReq.user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
      return;
    }

    res.locals.user = {
      id: authReq.user.id,
      role: authReq.user.role,
    } satisfies CurrentUser;

    next();
  });
};

// ==========================================
// REQUIRE ADMIN
// ==========================================

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const user = res.locals.user as CurrentUser | undefined;

  if (!user || user.role !== "admin") {
    res.status(403).json({
      success: false,
      message: "Admin access required",
    });
    return;
  }

  next();
};

// ==========================================
// GET CURRENT USER
// ==========================================

export const getCurrentUser = (res: Response): CurrentUser => {
  const user = res.locals.user as CurrentUser | undefined;

  if (!user) {
    throw new Error("Current user is not available");
  }

  return user;
};

// ==========================================
// OWNER OR ADMIN
// ==========================================

export const isOwnerOrAdmin = (
  ownerId: unknown,
  user: CurrentUser,
): boolean => {
  return (
    user.role === "admin" ||
    String(ownerId) === user.id
  );
};
