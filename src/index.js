const express = require("express");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const slotRoutes = require("./routes/slots");
const bookingRoutes = require("./routes/bookings");
const app = express();
app.use(express.json());
app.use("/slots", slotRoutes);
app.use("/auth", authRoutes);

app.use("/bookings", bookingRoutes);
connectDB();

app.get("/", (req, res) => {
  res.send("Booking API running");
});

app.listen(3000, () => console.log("Server started on port 3000"));
