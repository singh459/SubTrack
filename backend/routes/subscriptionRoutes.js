
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    addSubscription,
    getSubscriptions,
    updateSubscription,
    deleteSubscription
} = require("../controllers/subscriptionController");

// Add a subscription
router.post("/", protect, addSubscription);

// Get all subscriptions
router.get("/", protect, getSubscriptions);

// Update a subscription
router.put("/:id", protect, updateSubscription);

// Delete a subscription
router.delete("/:id", protect, deleteSubscription);

module.exports = router;
