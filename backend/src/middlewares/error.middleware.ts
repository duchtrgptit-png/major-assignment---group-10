
import type { ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (
  err,
  req,
  res,
  next,
) => {
  let statusCode = 500;
  let message = "Internal Server Error";

  // ==========================================
  // MongoDB Validation Error
  // ==========================================

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  }

  // ==========================================
  // MongoDB Cast Error
  // ==========================================

  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  // ==========================================
  // MongoDB Duplicate Key Error
  // ==========================================

  else if (err.code === 11000) {
    statusCode = 409;

    const field = Object.keys(err.keyValue || {})[0];

    message = field
      ? `${field} already exists`
      : "Duplicate data";
  }

  // ==========================================
  // Invalid JSON
  // ==========================================

  else if (
    err instanceof SyntaxError &&
    "status" in err &&
    err.status === 400
  ) {
    statusCode = 400;
    message = "Invalid JSON format";
  }

  // ==========================================
  // JWT Errors
  // ==========================================

  else if (
    err.name === "JsonWebTokenError" ||
    err.name === "TokenExpiredError"
  ) {
    statusCode = 401;
    message = "Token không hợp lệ hoặc đã hết hạn";
  }

  // ==========================================
  // MongoDB Connection Errors
  // ==========================================

  else if (
    err.name === "MongoServerSelectionError" ||
    err.name === "MongoNetworkError"
  ) {
    statusCode = 503;
    message = "Database service is temporarily unavailable";
  }

  // ==========================================
  // Custom HTTP Errors
  // ==========================================

  else if (
    typeof err.statusCode === "number" &&
    err.statusCode >= 400 &&
    err.statusCode <= 599
  ) {
    statusCode = err.statusCode;
    message = err.message || message;
  }

  // ==========================================
  // Response
  // ==========================================

  if (statusCode >= 500) {
    console.error("Server Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};

export default errorHandler;
