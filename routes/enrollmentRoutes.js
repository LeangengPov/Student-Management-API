
const express = require('express');
const router = express.Router();

const enrollmentController = require('../controllers/enrollmentController');

// GET: Get all enrollments
router.get('/', enrollmentController.getAllEnrollments);

// GET: Get enrollment by ID
router.get('/:id', enrollmentController.getEnrollmentById);

// POST: Create new enrollment
router.post('/', enrollmentController.createEnrollment);

// PUT: Update enrollment
router.put('/:id', enrollmentController.updateEnrollment);

// DELETE: Delete enrollment
router.delete('/:id', enrollmentController.deleteEnrollment);

module.exports = router;
