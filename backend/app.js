import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import reservationRouter from "./routes/reservationRoute.js";
import { dbConnection } from "./database/dbConnection.js";

dotenv.config({ path: "./config.env" });

const app = express();

// ✅ single DB connection
dbConnection();

// Middlewares
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());

// Routes
app.use("/api/v1/reservation", reservationRouter);

app.get("/", (req, res) =>
  res.status(200).json({ success: true, message: "HELLO WORLD" })
);

export default app;

