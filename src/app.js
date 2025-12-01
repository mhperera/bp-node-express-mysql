import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
