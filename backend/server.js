const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();
// User Routes
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
// Health Check Route
app.get("/", (req, res) => {
  res.send("API is running...");
});


// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
