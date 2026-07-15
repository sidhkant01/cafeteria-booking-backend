const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  try {
    const {
      userId,
      name,
      email,
      phone,
      persons,
      date,
      time,
      table,
      request,
    } = req.body;

    if (
      !userId ||
      !name ||
      !email ||
      !phone ||
      !persons ||
      !date ||
      !time ||
      !table
    ) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    // Same table + date + time check

    const alreadyBooked = await Booking.findOne({
      table,
      date,
      time,
    });

    if (alreadyBooked) {
      return res.status(400).json({
        message: "This table is already booked.",
      });
    }

    const booking = new Booking({
      userId,
      name,
      email,
      phone,
      persons,
      date,
      time,
      table,
      request,
    });

    await booking.save();

    res.status(201).json({
      message: "Booking Successful",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// ================= USER BOOKINGS =================

exports.getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({
      userId,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



// ================= ADMIN =================

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




// ================= UPDATE STATUS =================

exports.updateBookingStatus = async (req, res) => {
  try {

    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      message: "Booking Updated Successfully",
      booking
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};




// ================= DELETE =================

exports.deleteBooking = async (req, res) => {
  try {

    const booking = await Booking.findByIdAndDelete(
      req.params.id
    );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      message: "Booking Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};