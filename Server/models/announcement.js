const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Ttitle is required"],
        },
        message: {
            type: String,
            required: [true, "Message is required"],
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user",
            required: true,
        },
        targetAudience: {
            type: String,
            enum: ["All", "Employees", "Managers"],
            default: "All",
        },
    },
    {timestamps: true}
);

const Announcement = mongoose.model("Announcement", announcementSchema);
module.exports = Announcement;