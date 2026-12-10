
const User = require("../models/User");

// GET MONTHLY BUDGET
const getBudget = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("monthlyBudget");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            monthlyBudget: user.monthlyBudget ?? 0
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not fetch budget",
            error: error.message
        });
    }
};

// UPDATE MONTHLY BUDGET
const updateBudget = async (req, res) => {
    try {
        const { monthlyBudget } = req.body;

        if (
            monthlyBudget === undefined ||
            monthlyBudget === null ||
            monthlyBudget === "" ||
            !Number.isFinite(Number(monthlyBudget)) ||
            Number(monthlyBudget) < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid budget amount"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user._id,
            {
                monthlyBudget: Number(monthlyBudget)
            },
            {
                new: true,
                runValidators: true
            }
        ).select("monthlyBudget");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Monthly budget updated successfully",
            monthlyBudget: user.monthlyBudget
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not update budget",
            error: error.message
        });
    }
};

module.exports = {
    getBudget,
    updateBudget
};
