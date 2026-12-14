
const attendanceModel = require('../models/attendanceModel');

// GET all attendance
exports.getAllAttendance = async (req, res) => {
    try {
        const data = await attendanceModel.getAllAttendance();

        res.status(200).json({
            success: true,
            message: 'Get all attendance successfully',
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET attendance by ID
exports.getAttendanceById = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await attendanceModel.getAttendanceById(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Attendance not found'
            });
        }

        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// CREATE attendance
exports.createAttendance = async (req, res) => {
    try {
        const data = req.body;

        const attendanceId =
            await attendanceModel.createAttendance(data);

        res.status(201).json({
            success: true,
            message: 'Attendance created successfully',
            attendance_id: attendanceId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE attendance
exports.updateAttendance = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const result =
            await attendanceModel.updateAttendance(id, data);

        if (result === 0) {
            return res.status(404).json({
                success: false,
                message: 'Attendance not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Attendance updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE attendance
exports.deleteAttendance = async (req, res) => {
    try {
        const { id } = req.params;

        const result =
            await attendanceModel.deleteAttendance(id);

        if (result === 0) {
            return res.status(404).json({
                success: false,
                message: 'Attendance not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Attendance deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
