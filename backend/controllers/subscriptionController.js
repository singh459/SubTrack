
const Subscription = require("../models/Subscription");

// Add a new subscription
const addSubscription = async (req, res) => {
    try {
        const {
            name,
            amount,
            billingCycle,
            category,
            startDate,
            nextRenewalDate,
            reminderDays
        } = req.body;

        if (
            !name ||
            !amount ||
            !billingCycle ||
            !category ||
            !nextRenewalDate
        ) {
            return res.status(400).json({
                message: "Please fill in all required fields"
            });
        }

        const subscription = await Subscription.create({
            userId: req.user.id,
            name,
            amount,
            billingCycle,
            category,
            startDate: startDate || Date.now(),
            nextRenewalDate,
            reminderDays: reminderDays ?? 3
        });

        res.status(201).json({
            message: "Subscription added successfully",
            subscription
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not add subscription",
            error: error.message
        });
    }
};

// Get all subscriptions of logged-in user
const getSubscriptions = async (req, res) => {
    try {
        const subscriptions = await Subscription.find({
            userId: req.user.id
        }).sort({ nextRenewalDate: 1 });

        res.status(200).json({
            count: subscriptions.length,
            subscriptions
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not fetch subscriptions",
            error: error.message
        });
    }
};

// Update a subscription
const updateSubscription = async (req, res) => {
    try {
        const allowedFields = [
            "name",
            "amount",
            "billingCycle",
            "category",
            "startDate",
            "nextRenewalDate",
            "status",
            "reminderDays"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const subscription = await Subscription.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!subscription) {
            return res.status(404).json({
                message: "Subscription not found"
            });
        }

        res.status(200).json({
            message: "Subscription updated successfully",
            subscription
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not update subscription",
            error: error.message
        });
    }
};

// Delete a subscription
const deleteSubscription = async (req, res) => {
    try {
        const subscription = await Subscription.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!subscription) {
            return res.status(404).json({
                message: "Subscription not found"
            });
        }

        res.status(200).json({
            message: "Subscription deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not delete subscription",
            error: error.message
        });
    }
};

module.exports = {
    addSubscription,
    getSubscriptions,
    updateSubscription,
    deleteSubscription
};
