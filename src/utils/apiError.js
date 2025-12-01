export class ApiError extends Error {
  constructor(
    message,
    statusCode = 500,
    errorCode = "SERVER_ERROR",
    details = null
  ) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.details = details;
  }
}

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found", details = null) {
    super(message, 404, "NOT_FOUND", details);
  }
}

export class BadRequestError extends ApiError {
  constructor(message = "Bad request", details = null) {
    super(message, 400, "BAD_REQUEST", details);
  }
}
