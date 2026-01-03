import Reservation from "../models/Reservation.js";

export const sendReservation = async (req, res) => {
  try {
    console.log("Request body:", req.body);

    const reservation = await Reservation.create(req.body);

    console.log("Saved to DB:", reservation);

    res.status(201).json({
      success: true,
      message: "Reservation saved successfully",
    });
  } catch (error) {
    console.error("Error saving reservation:", error);
    res.status(500).json({
      success: false,
      message: "Failed to save reservation",
    });
  }
};
