
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getBudget,
    updateBudget
} = require("../controllers/budgetController");

// Get logged-in user's monthly budget
router.get("/", protect, getBudget);

// Update logged-in user's monthly budget
router.put("/", protect, updateBudget);

module.exports = router;
