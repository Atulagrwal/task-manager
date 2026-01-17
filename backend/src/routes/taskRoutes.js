const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks
} = require("../controllers/taskController");

// create task
router.post("/", authMiddleware, createTask);

// get tasks
router.get("/", authMiddleware, getTasks);

module.exports = router;