
const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        amount: {
            type: Number,
            required: true,
            min: 0.01
        },

        billingCycle: {
            type: String,
            enum: ["Monthly", "Quarterly", "Yearly"],
            required: true
        },

        category: {
            type: String,
            enum: [
                "Entertainment",
                "Music",
                "Education",
                "Fitness",
                "Software",
                "Storage",
                "Other"
            ],
            required: true
        },

        startDate: {
            type: Date,
            default: Date.now
        },

        nextRenewalDate: {
            type: Date,
            required: true
        },

        status: {
            type: String,
            enum: ["Active", "Paused", "Cancelled"],
            default: "Active"
        },

        reminderDays: {
            type: Number,
            default: 3,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const Subscription = mongoose.model(
    "Subscription",
    subscriptionSchema
);

module.exports = Subscription;
