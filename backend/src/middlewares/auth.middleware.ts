import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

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
