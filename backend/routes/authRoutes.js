
const express = require("express");
const multer = require("multer");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getMe,
    updateProfile,
    changePassword,
    uploadProfilePicture,
    deleteAccount
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, callback) => {
        if (file.mimetype.startsWith("image/")) {
            callback(null, true);
        } else {
            callback(new Error("Only image files are allowed"));
        }
    }
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);
router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);

router.put(
    "/profile-picture",
    protect,
    upload.single("profilePicture"),
    uploadProfilePicture
);

// DELETE ACCOUNT
router.delete("/delete-account", protect, deleteAccount);

module.exports = router;
