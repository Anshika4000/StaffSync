const Announcement = require("../models/announcement");

const createAnnouncement = async (req, res) => {
    try {
        
        const { title, message, targetAudience } = req.body;

        if (!title || !message) {
            return res.status(400).json({
                message: "Please provide title and content"
            });
        }

        const announcement = await Announcement.create({
            title,
            message,
            author: req.user._id,
            targetAudience: targetAudience || "All"
        });

        const populated = await Announcement.findById(announcement._id)
            .populate("author", "name email role");

        res.status(201).json({
            success: true,
            message: "Announcement created successfully",
            announcement: populated
        });

    } catch (error) {
        console.log("CREATE ANNOUNCEMENT ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};


const getAnnouncements = async (req, res) => {
    try {
        let filter = {};

        if (req.user.role === "Employee") {
            filter.targetAudience = { $in: ["All", "Employees"] };
        }
        else if (req.user.role === "Manager") {
            filter.targetAudience = { $in: ["All", "Managers"] };
        }

        const announcements = await Announcement.find(filter)
            .populate("author", "name email role department")
            .sort({ createdAt: -1 });

        res.status(200).json(announcements);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


module.exports = { createAnnouncement, getAnnouncements };