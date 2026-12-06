const express = require("express");
const router = express.Router();

const {
    applyLeave,
    getAllLeaves,
    getMyLeaves,
    updateLeaveStatus
} = require("../controllers/leaveController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// All authenticated users
router.post("/", protect, applyLeave);

router.get("/my", protect, getMyLeaves);

// HR and Manager
router.get("/", protect, authorizeRoles("HR", "Manager"), getAllLeaves);

router.put("/:id/status", protect, authorizeRoles("HR", "Manager"), updateLeaveStatus);

module.exports = router;