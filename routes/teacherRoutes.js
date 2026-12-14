
const express = require('express');
const router = express.Router();

const TeacherController = require('../controllers/teacherController');

// GET: Get all teachers
router.get('/', TeacherController.getAllTeachers);

// GET: Get teacher by ID
router.get('/:id', TeacherController.getTeacherById);

// POST: Create new teacher
router.post('/', TeacherController.createTeacher);

// PUT: Update teacher
router.put('/:id', TeacherController.updateTeacher);

// DELETE: Delete teacher
router.delete('/:id', TeacherController.deleteTeacher);

module.exports = router;
