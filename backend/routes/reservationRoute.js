import express from "express";
import { sendReservation } from "../controller/reservation.js"; // notice the curly braces

const router = express.Router();

router.post("/send", sendReservation);

export default router;
