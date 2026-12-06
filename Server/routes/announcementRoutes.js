const express = require("express");
const router = express.Router();

const {
    createAnnouncement,
    getAnnouncements
} = require("../controllers/announcementController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// HR only
router.post("/", protect, authorizeRoles("HR"), createAnnouncement);

// All authenticated users
router.get("/", protect, getAnnouncements);

module.exports = router;