
const express = require('express');
const router = express.Router();

const classController = require('../controllers/classController');

// GET: Get all classes
router.get('/', classController.getAllClasses);

// GET: Get class by ID
router.get('/:id', classController.getClassById);

// POST: Create new class
router.post('/', classController.createClass);

// PUT: Update class
router.put('/:id', classController.updateClass);

// DELETE: Delete class
router.delete('/:id', classController.deleteClass);

module.exports = router;
