const express = require("express");
const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * Create booking (protected)
 */
router.post("/", auth, async (req, res) => {
  const { slotId } = req.body;

  const slot = await Slot.findById(slotId);
  if (!slot) {
    return res.status(404).json({ message: "Slot not found" });
  }

  if (slot.isBooked) {
    return res.status(400).json({ message: "Slot already booked" });
  }

  const booking = new Booking({
    user: req.user,
    slot: slot._id
  });

  slot.isBooked = true;

  await booking.save();
  await slot.save();

  res.json({ message: "Slot booked successfully", booking });
});

/**
 * Get my bookings
 */
router.get("/", auth, async (req, res) => {
  const bookings = await Booking.find({ user: req.user })
    .populate("slot");

  res.json(bookings);
});

module.exports = router;
