
const Training = require("../models/training");

// Create Training
const createTraining = async (req, res) => {
    try {
        const training = await Training.create({
            ...req.body,
            createdBy: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Training created successfully",
            training
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Trainings
const getAllTrainings = async (req, res) => {
    try {
        const trainings = await Training.find()
            .populate("createdBy", "name email role")
            .populate("assignedTo", "name email department");

        res.status(200).json({
            success: true,
            count: trainings.length,
            trainings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Training By ID
const getTrainingById = async (req, res) => {
    try {
        const training = await Training.findById(req.params.id)
            .populate("createdBy", "name email role")
            .populate("assignedTo", "name email department");

        if (!training) {
            return res.status(404).json({
                success: false,
                message: "Training not found"
            });
        }

        res.status(200).json({
            success: true,
            training
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid training ID"
        });
    }
};

// Update Training
const updateTraining = async (req, res) => {
    try {
        const training = await Training.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!training) {
            return res.status(404).json({
                success: false,
                message: "Training not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Training updated successfully",
            training
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Training
const deleteTraining = async (req, res) => {
    try {
        const training = await Training.findByIdAndDelete(req.params.id);

        if (!training) {
            return res.status(404).json({
                success: false,
                message: "Training not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Training deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid training ID"
        });
    }
};

module.exports = {
    createTraining,
    getAllTrainings,
    getTrainingById,
    updateTraining,
    deleteTraining
};
