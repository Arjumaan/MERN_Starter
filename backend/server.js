// Import essential packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { MongoMemoryServer } = require("mongodb-memory-server");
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

app.get("/api/dashboard", (req, res) => {
  res.json({
    stats: {
      events: 120,
      clubs: 35,
      rating: "4.9/5",
    },
    events: [
      {
        id: 1,
        title: "Tech Expo 2026",
        date: "25 Sep 2026",
        location: "Innovation Hall",
        category: "Technology",
      },
      {
        id: 2,
        title: "Cultural Night",
        date: "30 Sep 2026",
        location: "Main Auditorium",
        category: "Culture",
      },
      {
        id: 3,
        title: "Startup Pitch Fest",
        date: "02 Oct 2026",
        location: "Business Block",
        category: "Innovation",
      },
    ],
    clubs: [
      {
        id: 1,
        name: "AI & Robotics Club",
        members: 180,
        focus: "Innovation and prototyping",
      },
      {
        id: 2,
        name: "Design Society",
        members: 140,
        focus: "Creative digital experiences",
      },
      {
        id: 3,
        name: "Music & Arts Club",
        members: 210,
        focus: "Performances and showcases",
      },
    ],
  });
});

// Define your API routes here (e.g., app.use("/api/events", eventRoutes);)
// ...

// Set Port
const PORT = process.env.PORT || 5000;

async function connectToDatabase() {
  if (process.env.MONGO_URI) {
    return mongoose.connect(process.env.MONGO_URI);
  }

  const mongoMemoryServer = await MongoMemoryServer.create();
  const mongoUri = mongoMemoryServer.getUri();
  console.log("ℹ️ Using in-memory MongoDB for local development");
  return mongoose.connect(mongoUri);
}

async function startServer() {
  try {
    await connectToDatabase();
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
}

startServer();
