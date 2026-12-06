const express = require("express");
const router = express.Router();

const {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// HR only
router.post("/", protect, authorizeRoles("HR"), createEmployee);

router.get("/", protect, authorizeRoles("HR"), getAllEmployees);

router.put("/:id", protect, authorizeRoles("HR"), updateEmployee);

router.delete("/:id", protect, authorizeRoles("HR"), deleteEmployee);

// Authenticated users
router.get("/:id", protect, getEmployeeById);

module.exports = router;