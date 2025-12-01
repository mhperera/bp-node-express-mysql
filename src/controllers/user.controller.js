import { UserModel } from "../models/user.model.js";
import { successResponse } from "../utils/response.js";
import { NotFoundError } from "../utils/apiError.js";

export const UserController = {
  getAll: async (req, res, next) => {
    try {
      const users = await UserModel.getAll();
      return successResponse(res, "Users fetched successfully", users);
    } catch (err) {
      next(err);
    }
  },

  get: async (req, res, next) => {
    try {
      const { id } = req.params;

      if (!id || isNaN(id)) {
        return res.status(400).json({
          status: "fail",
          message: "Invalid or missing ID",
          data: null,
          error: "VALIDATION_ERROR",
        });
      }
      const user = await UserModel.get(id);

      if(!user) {
        return res.status(404).json({
          status: "fail",
          message: "User not found",
          data: null,
          error: "NOT_FOUND",
        });
      }

      return successResponse(res, "User fetched successfully", user);
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;

      // Validate Request Body Exists
      if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
          status: "fail",
          message: "Request body cannot be empty",
          data: null,
          error: "VALIDATION_ERROR",
        });
      }

      // Required fields validation
      if (!name || !email) {
        return res.status(400).json({
          status: "fail",
          message: "Name and email are required",
          data: null,
          error: "VALIDATION_ERROR",
        });
      }

      // Type validation (basic but clean)
      if (typeof name !== "string" || typeof email !== "string") {
        return res.status(400).json({
          status: "fail",
          message: "Name and email must be strings",
          data: null,
          error: "VALIDATION_ERROR",
        });
      }

      const newUser = await UserModel.create({ name, email, password });
      return successResponse(res, "User created", newUser, 201);
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { name, email } = req.body;

      // Validate required fields
      if (!name || !email) {
        return res.status(400).json({
          status: "fail",
          message: "Name and email are required",
          data: null,
          error: "VALIDATION_ERROR",
        });
      }

      const [result] = await pool.query(
        "UPDATE users SET name = ?, email = ? WHERE id = ?",
        [name, email, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          status: "fail",
          message: "User not found",
          data: null,
          error: "NOT_FOUND",
        });
      }

      return res.status(200).json({
        status: "success",
        message: "User updated successfully",
        data: { id, name, email },
        error: null,
      });
    } catch (error) {
      return res.status(500).json({
        status: "error",
        message: "Internal Server Error",
        data: null,
        error: error.message,
      });
    }
  },

  remove: async (req, res, next) => {
    try {
      const { id } = req.params;

      const [result] = await pool.query("DELETE FROM users WHERE id = ?", [
        id,
      ]);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          status: "fail",
          message: "User not found",
          data: null,
          error: "NOT_FOUND",
        });
      }

      return res.status(200).json({
        status: "success",
        message: "User deleted successfully",
        data: { id },
        error: null,
      });
    } catch (error) {
      return res.status(500).json({
        status: "error",
        message: "Internal Server Error",
        data: null,
        error: error.message,
      });
    }
  },
};
