import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import type { UserRole } from "../models/user.model.js";

export interface AuthPayload {
  id: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: AuthPayload;
}

export const protect = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "Không có token, từ chối truy cập" });
    return;
  }

  try {
    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET;

    if (!token) {
      res.status(401).json({ message: "Không có token, từ chối truy cập" });
      return;
    }

    if (!secret) {
      res.status(500).json({ message: "Thiếu cấu hình JWT_SECRET" });
      return;
    }

    const decoded = jwt.verify(token, secret) as unknown as AuthPayload;
    req.user = {
      id: decoded.id,
      role: decoded.role,
    };
    next();
  } catch {
    res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn" });
  }
};

export const authorizeRoles = (...roles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.role)) {
      res
        .status(403)
        .json({ message: "Bạn không có quyền thực hiện thao tác này" });
      return;
    }
    next();
  };
};

export interface CurrentUser {
  id: string;
  role: "user" | "admin";
}

export const requireUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const id = req.header("x-user-id");
  const role = req.header("x-user-role") === "admin" ? "admin" : "user";

  if (!id || !mongoose.isValidObjectId(id)) {
    res.status(401).json({
      success: false,
      message: "Unauthorized: missing or invalid x-user-id header",
    });
    return;
  }

  res.locals.user = { id, role } satisfies CurrentUser;
  next();
};

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (getCurrentUser(res).role !== "admin") {
    res.status(403).json({
      success: false,
      message: "Admin access required",
    });
    return;
  }
  next();
};

export const getCurrentUser = (res: Response): CurrentUser =>
  res.locals.user as CurrentUser;

export const isOwnerOrAdmin = (ownerId: unknown, user: CurrentUser): boolean =>
  user.role === "admin" || String(ownerId) === user.id;
