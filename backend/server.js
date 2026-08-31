// Import essential packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Load environment variables from .env

// Initialize Express App
const app = express();

// Middleware
app.use(cors()); // Allow frontend to communicate with backend
app.use(express.json()); // Parse incoming JSON requests

// Basic Route for Testing
app.get("/", (req, res) => {
  res.send("CampusConnect Backend is Running! 🚀");
});

// Define your API routes here (e.g., app.use("/api/events", eventRoutes);)
// ...

// Set Port
const PORT = process.env.PORT || 5000;

// Connect to MongoDB and Start Server
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/campus-connect")
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Error connecting to MongoDB:", error.message);
  });
