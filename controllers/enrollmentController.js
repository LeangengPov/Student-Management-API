
const enrollmentModel = require('../models/enrollmentModel');

// GET: Get all enrollments
const getAllEnrollments = async (req, res) => {
    try {
        const enrollments =
            await enrollmentModel.getAllEnrollments();

        res.status(200).json({
            success: true,
            message: 'Get all enrollments successfully',
            data: enrollments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET: Get enrollment by ID
const getEnrollmentById = async (req, res) => {
    try {
        const id = req.params.id;

        const enrollment =
            await enrollmentModel.getEnrollmentById(id);

        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        res.status(200).json({
            success: true,
            data: enrollment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// POST: Create enrollment
const createEnrollment = async (req, res) => {
    try {
        const {
            student_id,
            class_id,
            enrollment_date,
            status
        } = req.body;

        if (!student_id || !class_id) {
            return res.status(400).json({
                success: false,
                message: 'student_id and class_id are required'
            });
        }

        const result =
            await enrollmentModel.createEnrollment({
                student_id,
                class_id,
                enrollment_date,
                status
            });

        res.status(201).json({
            success: true,
            message: 'Enrollment created successfully',
            enrollment_id: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// PUT: Update enrollment
const updateEnrollment = async (req, res) => {
    try {
        const id = req.params.id;

        const {
            student_id,
            class_id,
            enrollment_date,
            status
        } = req.body;

        if (!student_id || !class_id ||
            !enrollment_date || !status) {
            return res.status(400).json({
                success: false,
                message: 'All enrollment fields are required'
            });
        }

        const result =
            await enrollmentModel.updateEnrollment(id, {
                student_id,
                class_id,
                enrollment_date,
                status
            });

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enrollment updated successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE: Delete enrollment
const deleteEnrollment = async (req, res) => {
    try {
        const id = req.params.id;

        const result =
            await enrollmentModel.deleteEnrollment(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Enrollment not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Enrollment deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Export functions
module.exports = {
    getAllEnrollments,
    getEnrollmentById,
    createEnrollment,
    updateEnrollment,
    deleteEnrollment
};
