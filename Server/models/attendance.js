const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    date: {
        type: String,
        required: true,
    },

    checkInTime: {
        type: String,
        default: null,
    },

    checkOutTime: {
        type: String,
        default: null,
    },
    status: {
        type: String,
        enum: ["Present", "Absent"],
        default: "Absent",
    },
},{ timestamps: true});

attendanceSchema.index({ user: 1, date: 1}, {unique: true});

const Attendance = mongoose.model("Attendance", attendanceSchema);
module.exports = Attendance;