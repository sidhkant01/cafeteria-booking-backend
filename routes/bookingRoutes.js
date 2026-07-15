const express = require("express");

const router = express.Router();

const {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");

// Create Booking
router.post("/", createBooking);

// Get Logged-in User Bookings
router.get("/user/:userId", getUserBookings);

// Get All Bookings (Admin)
router.get("/", getAllBookings);

// Update Booking Status
router.put("/:id", updateBookingStatus);

// Delete Booking
router.delete("/:id", deleteBooking);

module.exports = router;