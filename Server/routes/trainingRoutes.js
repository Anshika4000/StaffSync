const express = require("express");
const router = express.Router();

const {
    createTraining,
    getAllTrainings,
    getTrainingById,
    updateTraining,
    deleteTraining
} = require("../controllers/trainingController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// HR only
router.post("/", protect, authorizeRoles("Manager"), createTraining);

router.put("/:id", protect, authorizeRoles("Manager"), updateTraining);

router.delete("/:id", protect, authorizeRoles("Manager"), deleteTraining);

// All authenticated users
router.get("/", protect, getAllTrainings);

router.get("/:id", protect, getTrainingById);

module.exports = router;