const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const passport = require("passport");

dotenv.config();
require("./config/passport"); // Load Google OAuth strategy

const app = express();

// Middleware
app.use(express.json());

// Enable CORS for frontend communication
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

// Initialize Passport (No session needed for JWT)
app.use(passport.initialize());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/auth", require("./routes/googleAuth"));
app.use("/api/user", require("./routes/userRoutes"));

// Default route for testing
app.get("/", (req, res) => {
  res.send("Cerope API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
