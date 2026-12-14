
const Teacher = require('../models/teacherModel');

// 1. Get All Teachers
const getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.getAllTeachers();

        res.status(200).json({
            success: true,
            message: 'Get all teachers successfully',
            data: teachers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get Teacher By ID
const getTeacherById = async (req, res) => {
    try {
        const { id } = req.params;

        const teacher = await Teacher.getTeacherById(id);

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        res.status(200).json({
            success: true,
            data: teacher
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Create Teacher
const createTeacher = async (req, res) => {
    try {
        const {
            first_name,
            last_name,
            gender,
            email,
            phone,
            address
        } = req.body;

        if (!first_name || !last_name) {
            return res.status(400).json({
                success: false,
                message: 'First name and last name are required'
            });
        }

        const teacherId = await Teacher.createTeacher({
            first_name,
            last_name,
            gender,
            email,
            phone,
            address
        });

        res.status(201).json({
            success: true,
            message: 'Teacher created successfully',
            teacher_id: teacherId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Teacher
const updateTeacher = async (req, res) => {
    try {
        const { id } = req.params;

        const affectedRows = await Teacher.updateTeacher(id, req.body);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found or no changes made'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Teacher updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Teacher
const deleteTeacher = async (req, res) => {
    try {
        const { id } = req.params;

        const affectedRows = await Teacher.deleteTeacher(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Teacher deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllTeachers,
    getTeacherById,
    createTeacher,
    updateTeacher,
    deleteTeacher
};
