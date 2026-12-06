const Attendance = require("../models/attendance");

// Get today's date according to Indian timezone
const getTodayDate = () => {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(new Date());
};

const markAttendance = async (req, res) => {
    try {
        const { type } = req.body;

        if (!["checkin", "checkout"].includes(type)) {
            return res.status(400).json({
                message: "Invalid attendance type",
            });
        }

        const today = getTodayDate();

        let attendance = await Attendance.findOne({
            user: req.user._id,
            date: today,
        });

        // CHECK IN
        if (type === "checkin") {

            if (attendance && attendance.checkInTime) {
                return res.status(400).json({
                    message: "Already checked in today",
                });
            }

            if (!attendance) {
                attendance = new Attendance({
                    user: req.user._id,
                    date: today,
                });
            }

            attendance.checkInTime = new Date().toLocaleTimeString(
                "en-IN",
                { timeZone: "Asia/Kolkata" }
            );

            attendance.status = "Present";

            await attendance.save();

            return res.status(201).json({
                message: "Check-in successful",
                attendance,
            });
        }

        // CHECK OUT
        if (type === "checkout") {

            if (!attendance || !attendance.checkInTime) {
                return res.status(400).json({
                    message: "Please check in first",
                });
            }

            if (attendance.checkOutTime) {
                return res.status(400).json({
                    message: "Already checked out today",
                });
            }

            attendance.checkOutTime = new Date().toLocaleTimeString(
                "en-IN",
                { timeZone: "Asia/Kolkata" }
            );

            await attendance.save();

            return res.status(200).json({
                message: "Check-out successful",
                attendance,
            });
        }

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


// GET ALL ATTENDANCE
const getAllAttendance = async (req, res) => {
    try {
        const attendanceRecords = await Attendance.find()
            .populate("user", "name email role")
            .sort({ date: -1 });

        res.status(200).json(attendanceRecords);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


// GET MY ATTENDANCE
const getMyAttendance = async (req, res) => {
    try {
        const myAttendance = await Attendance.find({
            user: req.user._id,
        }).sort({ date: -1 });

        res.status(200).json(myAttendance);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    markAttendance,
    getAllAttendance,
    getMyAttendance,
};
