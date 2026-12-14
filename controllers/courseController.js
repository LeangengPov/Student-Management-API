
const Course = require('../models/courseModel');

// 1. Get All Courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.getAllCourses();

        res.status(200).json({
            success: true,
            message: 'Get all courses successfully',
            data: courses
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get Course By ID
const getCourseById = async (req, res) => {
    try {
        const { id } = req.params;

        const course = await Course.getCourseById(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            data: course
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Create Course
const createCourse = async (req, res) => {
    try {
        const {
            course_name,
            course_code,
            description
        } = req.body;

        if (!course_name || !course_code) {
            return res.status(400).json({
                success: false,
                message: 'Course name and course code are required'
            });
        }

        const courseId = await Course.createCourse({
            course_name,
            course_code,
            description
        });

        res.status(201).json({
            success: true,
            message: 'Course created successfully',
            course_id: courseId
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Course
const updateCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const affectedRows = await Course.updateCourse(id, req.body);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Course not found or no changes made'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Course
const deleteCourse = async (req, res) => {
    try {
        const { id } = req.params;

        const affectedRows = await Course.deleteCourse(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Course not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Course deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Export Functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};
