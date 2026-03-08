import express from "express";
import authRouter from "./routes/app.routes.js";
import handleError from "./middleware/error.middleware.js";
import dotenv from "dotenv";

const app = express();
app.use(express.json());

dotenv.config();

app.use("/api/auth", authRouter);
app.use(handleError);

export default app;
