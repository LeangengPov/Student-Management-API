
const express = require('express');
const router = express.Router();

const CourseController = require('../controllers/courseController');

// GET: Get all courses
router.get('/', CourseController.getAllCourses);

// GET: Get course by ID
router.get('/:id', CourseController.getCourseById);

// POST: Create new course
router.post('/', CourseController.createCourse);

// PUT: Update course
router.put('/:id', CourseController.updateCourse);

// DELETE: Delete course
router.delete('/:id', CourseController.deleteCourse);

module.exports = router;
