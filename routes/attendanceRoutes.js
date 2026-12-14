
const express = require('express');
const router = express.Router();

const attendanceController = require('../controllers/attendanceController');

// GET all attendance
router.get('/', attendanceController.getAllAttendance);

// GET attendance by ID
router.get('/:id', attendanceController.getAttendanceById);

// CREATE attendance
router.post('/', attendanceController.createAttendance);

// UPDATE attendance
router.put('/:id', attendanceController.updateAttendance);

// DELETE attendance
router.delete('/:id', attendanceController.deleteAttendance);

module.exports = router;
