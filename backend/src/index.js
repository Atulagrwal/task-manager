const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// AUTH ROUTES
app.use("/api/auth", authRoutes);
// TASK ROUTES
app.use("/api/tasks", taskRoutes);
// protected test route
app.get("/api/test", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route working ✅",
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;

// test route
app.get("/", (req, res) => {
  res.send("🚀 Task Manager Backend Running");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});