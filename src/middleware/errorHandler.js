import { errorResponse } from "../utils/response.js";

export const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  const statusCode = err.statusCode || 500;

  return errorResponse(res, err.message, statusCode, {
    code: err.errorCode || "SERVER_ERROR",
    details: err.details || null,
  });
};
