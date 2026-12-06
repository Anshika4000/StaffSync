const express = require("express");
const router = express.Router();

const {
    markAttendance,
    getAllAttendance,
    getMyAttendance
} = require("../controllers/attendanceController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.post("/", protect, markAttendance);

// HR only
router.get("/", protect, authorizeRoles("HR"), getAllAttendance);

// All authenticated users
router.get("/my", protect, getMyAttendance);

module.exports = router;