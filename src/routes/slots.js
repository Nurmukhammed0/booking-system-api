const express = require("express");
const Slot = require("../models/Slot");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * Create slot (protected)
 */
router.post("/", auth, async (req, res) => {
  const { date, startTime, endTime } = req.body;

  const slot = new Slot({
    date,
    startTime,
    endTime
  });

  await slot.save();
  res.json(slot);
});

/**
 * Get all slots (public)
 */
router.get("/", async (req, res) => {
  const slots = await Slot.find();
  res.json(slots);
});

module.exports = router;
