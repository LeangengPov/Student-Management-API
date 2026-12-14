
const studentModel = require('../models/studentModel');

// Validate Student Data
const validateStudent = (data) => {
    const { student_code, first_name, last_name } = data;

    if (
        typeof student_code !== 'string' ||
        !student_code.trim() ||
        typeof first_name !== 'string' ||
        !first_name.trim() ||
        typeof last_name !== 'string' ||
        !last_name.trim()
    ) {
        return 'Student code, first name and last name are required';
    }

    if (
        data.gender != null &&
        !['Male', 'Female', 'Other'].includes(data.gender)
    ) {
        return 'Invalid gender';
    }

    return null;
};

// 1. Get All Students
const getAllStudents = async (req, res) => {
    try {
        const students = await studentModel.getAllStudents();

        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get Student By ID
const getStudentById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const student = await studentModel.getStudentById(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Create Student
const createStudent = async (req, res) => {
    try {
        const validationError = validateStudent(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const studentId = await studentModel.createStudent(req.body);

        res.status(201).json({
            success: true,
            message: 'Student created successfully',
            student_id: studentId
        });

    } catch (error) {
        console.error(error);
        
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Student code or email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Student
const updateStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const validationError = validateStudent(req.body);

        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        const affectedRows = await studentModel.updateStudent(
            id,
            req.body
        );

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found or no changes made'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student updated successfully'
        });

    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                success: false,
                message: 'Student code or email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Student
const deleteStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid student ID'
            });
        }

        const affectedRows = await studentModel.deleteStudent(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Student deleted successfully'
        });

    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                success: false,
                message: 'Cannot delete student because enrollment records exist'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Export Controllers
module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
