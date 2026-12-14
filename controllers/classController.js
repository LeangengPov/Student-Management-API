
const classModel = require('../models/classModel');

// GET: Get all classes
const getAllClasses = async (req, res) => {
    try {
        const classes = await classModel.getAllClasses();

        res.status(200).json({
            success: true,
            message: 'Get all classes successfully',
            data: classes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET: Get class by ID
const getClassById = async (req, res) => {
    try {
        const id = req.params.id;
        const classData = await classModel.getClassById(id);

        if (!classData) {
            return res.status(404).json({
                success: false,
                message: 'Class not found'
            });
        }

        res.status(200).json({
            success: true,
            data: classData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// POST: Create class
const createClass = async (req, res) => {
    try {
        const { class_name, teacher_id, course_id, room } = req.body;

        if (!class_name || !teacher_id || !course_id) {
            return res.status(400).json({
                success: false,
                message: 'class_name, teacher_id and course_id are required'
            });
        }

        const result = await classModel.createClass({
            class_name,
            teacher_id,
            course_id,
            room
        });

        res.status(201).json({
            success: true,
            message: 'Class created successfully',
            class_id: result.insertId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// PUT: Update class
const updateClass = async (req, res) => {
    try {
        const id = req.params.id;
        const { class_name, teacher_id, course_id, room } = req.body;

        if (!class_name || !teacher_id || !course_id) {
            return res.status(400).json({
                success: false,
                message: 'class_name, teacher_id and course_id are required'
            });
        }

        const result = await classModel.updateClass(id, {
            class_name,
            teacher_id,
            course_id,
            room
        });

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Class not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Class updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Delete class
const deleteClass = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await classModel.deleteClass(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Class not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Class deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllClasses,
    getClassById,
    createClass,
    updateClass,
    deleteClass
};
