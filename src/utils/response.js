export const successResponse = (
  res,
  message = "Success",
  data = null,
  statusCode = 200
) => {
  return res.status(statusCode).json({
    status: "success",
    message,
    data,
    error: null,
  });
};

export const errorResponse = (
  res,
  message = "Something went wrong",
  statusCode = 500,
  error = {}
) => {
  return res.status(statusCode).json({
    status: "error",
    message,
    data: null,
    error,
  });
};
