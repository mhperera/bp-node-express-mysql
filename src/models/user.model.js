import { db } from "../config/db.js";

export const UserModel = {
  async getAll() {
    const [rows] = await db.query("SELECT * FROM users");
    return rows;
  },

  async get(id) {
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
    return rows[0];
  },

  async create(data) {
    const [result] = await db.query("INSERT INTO users SET ?", data);
    return { id: result.insertId, ...data };
  },

  async update(id, data) {
    await db.query("UPDATE users SET ? WHERE id = ?", [data, id]);
    return { message: "Updated" };
  },

  async remove(id) {
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    return { message: "Deleted" };
  }
};
