
const express = require('express');
const router = express.Router();

const studentController = require('../controllers/studentController');

// GET - Get All Students
router.get('/', studentController.getAllStudents);

// GET - Get Student By ID
router.get('/:id', studentController.getStudentById);

// POST - Create Student
router.post('/', studentController.createStudent);

// PUT - Update Student
router.put('/:id', studentController.updateStudent);

// DELETE - Delete Student
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
